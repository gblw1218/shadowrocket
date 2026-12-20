const DEBUG = false;
const GENERIC_CLEAN = true;

const AD_KEY_RE = /^(?:ad|ads|advert|adverts|advertisement|advertisements|advertisment|advertisments|advertisings|ad_info|ad_infos|ad_list|ad_item|ad_items|ad_card|ad_cards|ad_banner|ad_banners|ad_splash|ad_union|ad_union_list|splash_ad|advertisement_info|advertisements_info|recommend_ad|recommend_ads|recommend_ad_list)$/i;

const AD_TYPE_RE = /(^|[^a-z0-9])ads?($|[^a-z0-9])/i;

const normalizeKey = (key) => key.replace(/[A-Z]/g, (char) => '_' + char.toLowerCase());

const isAdKey = (key) => AD_KEY_RE.test(normalizeKey(key));

const isAdItem = (item) => {
    if (!item || typeof item !== 'object') return false;
    if (item.is_ad === true || item.isAd === true || item.ad === true || item.is_advertising === true) return true;
    const type = item.type || item.item_type || item.card_type || item.module;
    return typeof type === 'string' && (AD_TYPE_RE.test(type) || /advert/i.test(type));
};

const sanitize = (value, stats) => {
    if (Array.isArray(value)) {
        let changed = false;
        const result = [];
        for (const item of value) {
            if (isAdItem(item)) {
                changed = true;
                stats.removed += 1;
                continue;
            }
            const cleaned = sanitize(item, stats);
            if (cleaned !== item) changed = true;
            result.push(cleaned);
        }
        return changed ? result : value;
    }
    if (value && typeof value === 'object') {
        let changed = false;
        const result = {};
        for (const [key, val] of Object.entries(value)) {
            if (isAdKey(key)) {
                changed = true;
                stats.removed += 1;
                continue;
            }
            const cleaned = sanitize(val, stats);
            if (cleaned !== val) changed = true;
            result[key] = cleaned;
        }
        return changed ? result : value;
    }
    return value;
};

const removePath = (root, path) => {
    const parts = path.split('.');
    let current = root;
    for (let i = 0; i < parts.length - 1; i += 1) {
        if (!current || typeof current !== 'object') return false;
        current = current[parts[i]];
    }
    if (!current || typeof current !== 'object') return false;
    const last = parts[parts.length - 1];
    if (!Object.prototype.hasOwnProperty.call(current, last)) return false;
    delete current[last];
    return true;
};

const cleanSpecific = (root, url) => {
    let removed = 0;
    const remove = (path) => {
        if (removePath(root, path)) removed += 1;
    };
    const zero = (container, key) => {
        if (container && typeof container === 'object' && Object.prototype.hasOwnProperty.call(container, key) && container[key] !== 0) {
            container[key] = 0;
            removed += 1;
        }
    };

    if (/amap\.(?:com|cn)|autonavi\.com/i.test(url)) {
        ['data.splash_screen', 'data.ad_list', 'data.recommend_cards', 'data.advertisings', 'data.ads', 'data.ad_cards'].forEach(remove);
    } else if (/kugou\.com|music\.163\.com/i.test(url)) {
        ['ads', 'splash', 'advertisings', 'ad_info', 'ad_items', 'data.ads', 'data.splash', 'data.advertisings', 'data.ad_list', 'data.ad_info', 'data.ad_items', 'data.recommend_ads', 'data.ad_cards'].forEach(remove);
    } else if (/weixin\.qq\.com/i.test(url)) {
        ['advertisement_info', 'advertisements_info', 'ad_info', 'ad_infos'].forEach(remove);
        zero(root, 'advertisement_num');
        if (root && root.data && typeof root.data === 'object') zero(root.data, 'advertisement_num');
    } else if (/cainiao\.(?:com|cn)/i.test(url)) {
        ['data.ads', 'data.splash', 'data.slide', 'data.banner', 'data.banners', 'data.advertisings', 'data.ad_list', 'data.ad_info'].forEach(remove);
    }

    return removed;
};

const utf8Length = (text) => {
    let bytes = 0;
    for (let i = 0; i < text.length; i += 1) {
        const code = text.charCodeAt(i);
        if (code < 0x80) bytes += 1;
        else if (code < 0x800) bytes += 2;
        else if (code >= 0xd800 && code <= 0xdbff && i + 1 < text.length) {
            const next = text.charCodeAt(i + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                bytes += 4;
                i += 1;
                continue;
            }
            bytes += 3;
        } else bytes += 3;
    }
    return bytes;
};

const hasContentLength = (headers) => Object.keys(headers).some((name) => name.toLowerCase() === 'content-length');

const hasContentEncoding = (headers) => Object.keys(headers).some((name) => name.toLowerCase() === 'content-encoding');

const main = () => {
    if (!$response || !$request) {
        $done();
        return;
    }
    const url = $request.url;
    const headers = $response.headers || {};
    const body = $response.body;

    if (body == null) {
        $done();
        return;
    }

    const rawType = headers['Content-Type'] || headers['content-type'] || '';
    const contentType = String(rawType).toLowerCase();

    if (/^image\/|^audio\/|^video\/|^font\//.test(contentType)) {
        $done({ body });
        return;
    }

    let text;
    if (typeof body === 'string') {
        text = body;
    } else if (typeof TextDecoder !== 'undefined' && (Object.prototype.toString.call(body) === '[object ArrayBuffer]' || ArrayBuffer.isView(body))) {
        text = new TextDecoder().decode(body);
    } else {
        $done({ body });
        return;
    }

    if (!text) {
        $done({ body });
        return;
    }

    let data;
    try {
        data = JSON.parse(text.replace(/^\uFEFF/, ''));
    } catch (error) {
        if (DEBUG) console.log(`ads_clean: not JSON, skipped: ${url}`);
        $done({ body });
        return;
    }

    const stats = { removed: 0 };
    stats.removed += cleanSpecific(data, url);
    if (GENERIC_CLEAN) data = sanitize(data, stats);

    if (stats.removed === 0) {
        if (DEBUG) console.log(`ads_clean: no changes: ${url}`);
        $done({ body });
        return;
    }

    const newBody = JSON.stringify(data);
    let outHeaders = headers;
    if (hasContentLength(headers) || hasContentEncoding(headers)) {
        outHeaders = { ...headers };
        const length = String(utf8Length(newBody));
        for (const name of Object.keys(headers)) {
            const lower = name.toLowerCase();
            if (lower === 'content-length') outHeaders[name] = length;
            else if (lower === 'content-encoding') delete outHeaders[name];
        }
    }

    if (DEBUG) console.log(`ads_clean: removed ${stats.removed} item(s): ${url}`);
    $done({ body: newBody, headers: outHeaders });
};

main();