let customCharStart = "OK组";

const keywordsToNames = {
    // ================= 🚀 第一梯队：亚太核心主力 =================
    "香港|HK|Hong Kong|HKSAR|港澳|港": { area: "🇭🇰香港", flag: "🚀" },
    "澳门|澳門|MO|Macao|Macau": { area: "🇲🇴澳门", flag: "🚀" },
    "台湾|台灣|台北|新北|桃园|台中|台南|高雄|湾湾|TW|Taiwan|Taipei|Kaohsiung|TPE": { area: "🇹🇼台湾", flag: "🚀" },
    "新加坡|狮城|SG|Singapore|SIN|LionCity": { area: "🇸🇬新加坡", flag: "🚀" },
    "日本|东京|大阪|名古屋|福冈|北海道|JP|NRT|KIX|HND|Tokyo|Japan|Osaka|Nagoya": { area: "🇯🇵日本", flag: "🚀" },
    "韩国|首尔|釜山|仁川|春川|KR|Korea|South Korea|Seoul|Busan|SEL|ICN": { area: "🇰🇷韩国", flag: "🚀" },

    // ================= 🔥 第二梯队：欧美核心骨干网 =================
    "美国|美國|US|USA|洛杉矶|洛杉磯|西雅图|圣何塞|硅谷|纽约|芝加哥|达拉斯|亚特兰大|迈阿密|凤凰城|弗吉尼亚|阿什本|States|American|Los Angeles|Seattle|San Jose|New York|Chicago|Dallas|Atlanta|Miami|Phoenix|Ashburn|LAX|SFO|SEA|SJC|NYC|DFW|ORD|IAD": { area: "🇺🇸美国", flag: "🔥" },
    "加拿大|多伦多|温哥华|蒙特利尔|渥太华|CA|Canada|Toronto|Vancouver|Montreal|YYZ|YVR": { area: "🇨🇦加拿大", flag: "🔥" },
    "英国|伦敦|曼彻斯特|伯明翰|爱丁堡|GB|UK|United Kingdom|England|London|Manchester|Birmingham|LHR": { area: "🇬🇧英国", flag: "🔥" },
    "德国|法兰克福|柏林|慕尼黑|汉堡|汉诺威|杜塞尔多夫|纽伦堡|Dusseldorf|Frankfurt|Germany|DE|Berlin|Munich|Hamburg|Hanover|Nuremberg|FRA": { area: "🇩🇪德国", flag: "🔥" },
    "法国|巴黎|里昂|马赛|斯特拉斯堡|FR|France|Paris|Lyon|Marseille|CDG": { area: "🇫🇷法国", flag: "🔥" },
    "荷兰|阿姆斯特丹|鹿特丹|海牙|NL|Netherlands|Amsterdam|Rotterdam|AMS": { area: "🇳🇱荷兰", flag: "🔥" },
    "瑞士|苏黎世|日内瓦|CH|Switzerland|Zurich|Geneva|ZRH": { area: "🇨🇭瑞士", flag: "🔥" },
    "瑞典|斯德哥尔摩|哥德堡|SE|Sweden|Stockholm|Gothenburg|ARN": { area: "🇸🇪瑞典", flag: "🔥" },
    "芬兰|赫尔辛基|FI|Finland|Helsinki|HEL": { area: "🇫🇮芬兰", flag: "🔥" },
    "爱尔兰|都柏林|IE|Ireland|Dublin|DUB": { area: "🇮🇪爱尔兰", flag: "🔥" },
    "卢森堡|Luxembourg|LU|Luxembourg City": { area: "🇱🇺卢森堡", flag: "🔥" },
    "澳大利亚|澳洲|悉尼|墨尔本|布里斯班|珀斯|AU|Australia|Sydney|Melbourne|Brisbane|Perth|SYD|MEL": { area: "🇦🇺澳大利亚", flag: "🔥" },

    // ================= 🍀 第三梯队：区域次级枢纽与跨区功能节点 =================
    "西班牙|马德里|巴塞罗那|ES|Spain|Madrid|Barcelona|MAD|BCN": { area: "🇪🇸西班牙", flag: "🍀" },
    "意大利|罗马|米兰|那不勒斯|IT|Italy|Rome|Milan|Naples|MXP": { area: "🇮🇹意大利", flag: "🍀" },
    "奥地利|维也纳|AT|Austria|Vienna|VIE": { area: "🇦🇹奥地利", flag: "🍀" },
    "波兰|华沙|克拉科夫|PL|Poland|Warsaw|Krakow|WAW": { area: "🇵🇱波兰", flag: "🍀" },
    "捷克|布拉格|CZ|Czech|Czechia|Prague|PRG": { area: "🇨🇿捷克", flag: "🍀" },
    "丹麦|哥本哈根|Denmark|DK|Copenhagen|Aarhus|Odense|CPH": { area: "🇩🇰丹麦", flag: "🍀" },
    "挪威|奥斯陆|NO|Norway|Oslo|OSL": { area: "🇳🇴挪威", flag: "🍀" },
    "冰岛|雷克雅未克|IS|Iceland|Reykjavik": { area: "🇮🇸冰岛", flag: "🍀" },
    "爱沙尼亚|塔林|Estonia|EE|Tallinn": { area: "🇪🇪爱沙尼亚", flag: "🍀" },
    "新西兰|奥克兰|NZ|New Zealand|Auckland|AKL": { area: "🇳🇿新西兰", flag: "🍀" },
    "阿联酋|阿拉伯联合酋长国|United Arab Emirates|UAE|AE|迪拜|Dubai|阿布扎比|Abu Dhabi|DXB": { area: "🇦🇪阿联酋", flag: "🍀" },
    "沙特|沙特阿拉伯|利雅得|吉达|SA|Saudi Arabia|Riyadh|Jeddah": { area: "🇸🇦沙特", flag: "🍀" },
    "以色列|Israel|IL|耶路撒冷|Jerusalem|特拉维夫|Tel Aviv": { area: "🇮🇱以色列", flag: "🍀" },
    "卡塔尔|卡達|Qatar|QA|多哈|Doha": { area: "🇶🇦卡塔尔", flag: "🍀" },
    "巴林|Bahrain|BH|Manama": { area: "🇧🇭巴林", flag: "🍀" },
    "马来西亚|吉隆坡|槟城|柔佛|MY|Malaysia|Kuala Lumpur|Penang|Johor|KUL": { area: "🇲🇾马来西亚", flag: "🍀" },
    "泰国|曼谷|清迈|普吉|TH|Thailand|Bangkok|Chiang Mai|BKK": { area: "🇹🇭泰国", flag: "🍀" },
    "越南|河内|胡志明|VN|Vietnam|Hanoi|Ho Chi Minh|SGN|HAN": { area: "🇻🇳越南", flag: "🍀" },
    "菲律宾|马尼拉|PH|Philippines|Manila|MNL": { area: "🇵🇭菲律宾", flag: "🍀" },
    "印度尼西亚|雅加达|印尼|ID|Indonesia|Jakarta|CGK": { area: "🇮🇩印尼", flag: "🍀" },
    "印度|孟买|德里|班加罗尔|钦奈|IN|India|Mumbai|Delhi|Bangalore|Chennai|BOM|DEL": { area: "🇮🇳印度", flag: "🍀" },
    "巴西|圣保罗|里约热内卢|BR|Brazil|São Paulo|Sao Paulo|Rio de Janeiro|GRU": { area: "🇧🇷巴西", flag: "🍀" },
    "智利|圣地亚哥|CL|Chile|Santiago|SCL": { area: "🇨🇱智利", flag: "🍀" },
    "墨西哥|墨西哥城|瓜达拉哈拉|MX|Mexico|Mexico City|Guadalajara|MEX": { area: "🇲🇽墨西哥", flag: "🍀" },
    "阿根廷|布宜诺斯艾利斯|AR|Argentina|Buenos Aires|EZE": { area: "🇦🇷阿根廷", flag: "🍀" }
};

let newTitle = $server.title.replace(/([a-z])([A-Z])/g, '$1 $2');
let titleFlag = false;
let flagIcon = '';

for (const keyword in keywordsToNames) {
    const aliases = keyword.split('|');
    for (const alias of aliases) {
        const isShortCode = /^[A-Za-z0-9]{2,3}$/.test(alias);
        const pattern = isShortCode
            ? `(^|[^A-Za-z0-9])${alias}([^A-Za-z0-9]|$)`
            : alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(pattern, 'i').test(newTitle)) {
            newTitle = keywordsToNames[keyword].area;
            flagIcon = keywordsToNames[keyword].flag;
            titleFlag = true;
            break;
        }
    }
    if (titleFlag) {
        break;
    }
}

if (!titleFlag) {
    flagIcon = '💎';
    newTitle = '💎边角料';
}

const map = globalThis.map || (globalThis.map = {});
map[newTitle] = (map[newTitle] || 0) + 1;

$server.title = `${customCharStart} ${flagIcon}-${newTitle}#${map[newTitle]}`;
return true;