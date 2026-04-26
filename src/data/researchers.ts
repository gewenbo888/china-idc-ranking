export interface Researcher {
  id: number;
  name_en: string;
  name_zh: string;
  affiliation_en: string;
  affiliation_zh: string;
  field_en: string;
  field_zh: string;
  h_index: number;
  citations: number;
  papers: number;
  notable_work_en: string;
  notable_work_zh: string;
  country: string;
  native_province_en: string;
  native_province_zh: string;
  homepage?: string;
}

export interface ProvinceStats {
  province_en: string;
  province_zh: string;
  count: number;
  researchers: Researcher[];
  avg_h_index: number;
  total_citations: number;
}

export function getProvinceStats(data: Researcher[]): ProvinceStats[] {
  const map = new Map<string, Researcher[]>();
  for (const r of data) {
    const key = r.native_province_en;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(r);
  }
  const stats: ProvinceStats[] = [];
  for (const [province_en, rs] of map) {
    stats.push({
      province_en,
      province_zh: rs[0].native_province_zh,
      count: rs.length,
      researchers: rs.sort((a, b) => b.h_index - a.h_index),
      avg_h_index: Math.round(rs.reduce((s, r) => s + r.h_index, 0) / rs.length),
      total_citations: rs.reduce((s, r) => s + r.citations, 0),
    });
  }
  return stats.sort((a, b) => b.count - a.count || b.avg_h_index - a.avg_h_index);
}

type _R = {
  n: string; z: string;
  a: string; az: string;
  f: string; fz: string;
  h: number; c: number; p: number;
  w: string; wz: string;
  g: string;
  pn: string; pz: string;
  hp?: string;
};

// Approximate composite "Scale Rating" (0-100) based on publicly reported MW capacity,
// number of operating data centers, and overall industry standing as of Q1 2026.
// Sources: company filings (NASDAQ/HKEX/SSE/SZSE), China IDC Quan annual reports,
// Structure Research, Cushman & Wakefield 2025 China DC reports. Approximate, not endorsement.

const _data: _R[] = [
  // === Tier 1: Hyperscale-grade national operators ===
  {n:"GDS Holdings",z:"万国数据",a:"NASDAQ:GDS · HKEX:9698",az:"NASDAQ:GDS · 港股:9698",f:"Hyperscale + Retail Colocation",fz:"超大规模 + 零售型主机托管",h:98,c:1450,p:108,w:"China's largest carrier-neutral IDC. 100+ DCs across Beijing, Shanghai, Shenzhen, Guangzhou, Chengdu, Chongqing, Hong Kong + GDS International (Indonesia, Malaysia)",wz:"中国最大的运营商中立IDC。100余座数据中心覆盖北京、上海、深圳、广州、成都、重庆、香港，GDS International 进军印尼、马来西亚",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.gds-services.com"},
  {n:"VNET Group",z:"世纪互联",a:"NASDAQ:VNET",az:"NASDAQ:VNET",f:"Wholesale + Retail + Hyperscale",fz:"批发型 + 零售型 + 超大规模",h:92,c:980,p:55,w:"China's first carrier-neutral IDC (1996). Major retail footprint plus hyperscale 'super hub' campuses in Hebei (Huailai), Inner Mongolia (Ulanqab), Datong",wz:"中国首家电信运营商中立IDC（1996年）。零售布局广泛，在河北怀来、内蒙古乌兰察布、山西大同建设超大规模「超级枢纽」园区",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.vnet.com"},
  {n:"ChinData Group",z:"秦淮数据",a:"Bain Capital (private)",az:"贝恩资本（已私有化）",f:"Hyperscale Greenfield Campuses",fz:"超大规模新建园区",h:90,c:1100,p:32,w:"Pure-hyperscale operator. Flagship campuses in Hebei (Huailai Taihang Mountain Base) + Inner Mongolia (Datong Lingqiu) + Malaysia (Johor Sedenak Tech Park)",wz:"纯超大规模运营商。旗舰园区位于河北怀来太行山基地、内蒙古大同灵丘、马来西亚柔佛 Sedenak 科技园",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.chindatagroup.com"},
  {n:"Beijing Sinnet Technology",z:"光环新网",a:"SZSE:300383",az:"深证:300383",f:"Cloud-Anchor + Wholesale",fz:"云锚定型 + 批发型",h:85,c:520,p:18,w:"Operates AWS China (Beijing) Region. Major DCs in Beijing (Yanjiao, Jiuxianqiao), Shanghai, Hebei (Langfang)",wz:"运营 AWS 中国（北京）区域。主要数据中心位于北京（燕郊、酒仙桥）、上海、河北（廊坊）",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.sinnet.com.cn"},
  {n:"Shanghai AtHub",z:"数据港",a:"SHSE:603881",az:"沪证:603881",f:"Build-to-Suit for Hyperscalers",fz:"超大规模客户定制（BTS）",h:84,c:480,p:31,w:"Alibaba Cloud's primary BTS partner. Major campuses in Shanghai (Pudong), Inner Mongolia (Ulanqab), Hebei (Zhangjiakou), Jiangsu (Nantong, Kunshan)",wz:"阿里云的核心定制（BTS）合作伙伴。主要园区位于上海浦东、内蒙古乌兰察布、河北张家口、江苏南通与昆山",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.athub.com.cn"},

  // === Tier 2: Large public companies ===
  {n:"Aofei Data",z:"奥飞数据",a:"SZSE:300738",az:"深证:300738",f:"Greater Bay Area Hyperscale",fz:"粤港澳大湾区超大规模",h:78,c:320,p:14,w:"GBA leader. Anchor DCs in Guangzhou (Nansha, Shisanhang), Shenzhen, Wuhan + Bytedance/Tencent contracts",wz:"大湾区领头羊。核心数据中心位于广州南沙、十三行、深圳与武汉，承接字节跳动、腾讯合约",g:"🇨🇳",pn:"Guangzhou",pz:"广州",hp:"https://www.aofei-data.com"},
  {n:"Wangsu Science & Technology",z:"网宿科技",a:"SZSE:300017",az:"深证:300017",f:"CDN + Edge IDC",fz:"CDN + 边缘 IDC",h:76,c:280,p:22,w:"Pioneer in CDN + IDC convergence. Edge nodes across 30+ cities, anchor DCs in Shanghai, Hangzhou, Beijing",wz:"CDN+IDC融合先驱。边缘节点覆盖 30 余城，核心数据中心位于上海、杭州、北京",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.wangsu.com"},
  {n:"SUNeVision (iAdvantage)",z:"新意网集团",a:"HKEX:1686 · Sun Hung Kai Properties",az:"港股:1686 · 新鸿基地产",f:"Hong Kong Carrier-Neutral",fz:"香港运营商中立",h:75,c:240,p:12,w:"Hong Kong's largest carrier-neutral IDC. Flagship MEGA-i (HK), MEGA Plus, MEGA Two, MEGA-iAdvantage (Tseung Kwan O)",wz:"香港最大的运营商中立IDC。旗舰设施 MEGA-i（香港）、MEGA Plus、MEGA Two、MEGA-iAdvantage（将军澳）",g:"🇭🇰",pn:"Hong Kong",pz:"香港",hp:"https://www.sunevision.com"},
  {n:"Baosight Software",z:"宝信软件",a:"SHSE:600845 · Baosteel Group",az:"沪证:600845 · 宝钢集团",f:"Industrial-Power-Backed IDC",fz:"工业电力支撑型 IDC",h:73,c:260,p:6,w:"Leverages Baosteel surplus power + brownfield sites. Major DCs in Shanghai (Baoshan Luojing), Wuhan, Meishan (Nanjing)",wz:"借助宝钢余电与棕地。主要数据中心位于上海宝山罗泾、武汉与南京梅山",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.baosight.com"},
  {n:"Dr. Peng Telecom & Media",z:"鹏博士",a:"SHSE:600804",az:"沪证:600804",f:"Veteran ISP + IDC",fz:"老牌 ISP + IDC",h:68,c:200,p:14,w:"Veteran broadband + IDC. Beijing Tongzhou Yunji, Shanghai, Guangzhou, Shenyang, Chongqing campuses",wz:"老牌宽带 + IDC。北京通州云基地、上海、广州、沈阳、重庆均有园区",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.dr-peng.com"},

  // === Tier 2 (private + cloud-led) ===
  {n:"Yovole Networks",z:"有孚网络",a:"Private (Hony Capital)",az:"私有（弘毅投资）",f:"Tier-1-City Retail Colocation",fz:"一线城市零售型主机托管",h:70,c:230,p:11,w:"Premium retail colocation. Cloud Computing Park flagships in Shanghai (Qingpu), Beijing (Zhongguancun), Suzhou, Tianjin",wz:"高端零售型主机托管。云计算园区旗舰位于上海青浦、北京中关村、苏州与天津",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.youfu.cn"},
  {n:"CITIC Telecom CPC",z:"中信国际电讯 CPC",a:"HKEX:1883 · CITIC Group",az:"港股:1883 · 中信集团",f:"Pan-Asia Managed IDC",fz:"泛亚托管 IDC",h:72,c:340,p:25,w:"Pan-Asia footprint. Hong Kong, Beijing, Shanghai, Guangzhou + Singapore, Malaysia, Indonesia, Taiwan",wz:"泛亚布局。香港、北京、上海、广州 + 新加坡、马来西亚、印尼、台湾",g:"🇭🇰",pn:"Hong Kong",pz:"香港",hp:"https://www.citictel-cpc.com"},
  {n:"UCloud Information",z:"优刻得",a:"SHSE:688158 (STAR Market)",az:"沪证科创板:688158",f:"Cloud + Self-Built IDC",fz:"公有云 + 自建 IDC",h:66,c:160,p:7,w:"Cloud-first with major self-built sites: Wujiang (Shanghai), Ulanqab (Inner Mongolia), Beijing",wz:"以公有云为主，自建大型园区：上海乌江、内蒙古乌兰察布、北京",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.ucloud.cn"},
  {n:"Inspur Cloud Information",z:"浪潮云信息",a:"Inspur Group",az:"浪潮集团",f:"Government + Industry Cloud IDC",fz:"政企云 IDC",h:65,c:210,p:18,w:"Government cloud anchor. Operates Inspur DCs in Jinan, Beijing, Chongqing, Guiyang + 'distributed cloud' nodes",wz:"政府云锚定。在济南、北京、重庆、贵阳运营浪潮数据中心，并部署「分布式云」节点",g:"🇨🇳",pn:"Jinan",pz:"济南",hp:"https://www.inspur-cloud.com"},
  {n:"Sugon Information Industry",z:"中科曙光",a:"SHSE:603019 · CAS",az:"沪证:603019 · 中国科学院",f:"HPC + Liquid-Cooled DC",fz:"超算 + 液冷数据中心",h:64,c:140,p:9,w:"China's HPC + liquid-cooling pioneer. Sugon Sugar Cube series in Beijing, Tianjin, Chengdu, Xi'an, Hefei",wz:"中国超算与液冷先驱。「曙光方糖」系列部署于北京、天津、成都、西安与合肥",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.sugon.com"},

  // === Tier 3: Regional + Specialist ===
  {n:"PowerLeader Computer",z:"宝德计算机",a:"Private",az:"民营",f:"Server Vendor + Self-Built IDC",fz:"服务器厂商 + 自建 IDC",h:58,c:90,p:5,w:"Server OEM that builds + operates DCs. Anchor in Shenzhen (Guangming, Bao'an), Tianjin",wz:"服务器 OEM 厂商兼建兼运。深圳光明、宝安以及天津设有核心数据中心",g:"🇨🇳",pn:"Shenzhen",pz:"深圳",hp:"https://www.powerleader.com.cn"},
  {n:"Tianjin Zhuolang Tech",z:"卓朗科技",a:"Private",az:"民营",f:"Northern China Regional Operator",fz:"北方区域运营商",h:55,c:80,p:6,w:"Tianjin Eco-City flagship. Northern China focus + cloud platform layer",wz:"天津生态城旗舰园。聚焦华北，并叠加云平台层",g:"🇨🇳",pn:"Tianjin",pz:"天津",hp:"https://www.troila.com"},
  {n:"Zhongjia Bochuang",z:"中嘉博创",a:"SHSE:000889",az:"深证:000889",f:"Telecom Service + IDC Integration",fz:"电信服务 + IDC 集成",h:54,c:110,p:8,w:"Combines telco engineering services with self-built IDC. Beijing, Hebei, Shandong",wz:"将电信工程服务与自建 IDC 结合。布局北京、河北、山东",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.bjzjbc.com"},
  {n:"Datang Telecom DC",z:"大唐移动数据中心",a:"Datang Telecom Group · CICT",az:"大唐电信 · 中国信科集团",f:"State-Owned Telecom IDC",fz:"国有电信 IDC",h:53,c:95,p:7,w:"CICT-affiliated. DCs in Beijing, Wuhan, Xi'an, Chongqing supporting state-owned tenants",wz:"中国信科旗下。北京、武汉、西安、重庆数据中心服务国资客户",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.datanggroup.cn"},
  {n:"Westone Information Industry",z:"卫士通信息",a:"SZSE:002268 · CETC",az:"深证:002268 · 中国电科",f:"Crypto-Secure Government IDC",fz:"涉密政务 IDC",h:52,c:70,p:5,w:"Cryptography-secure DCs for government tenants. Chengdu HQ, Beijing, Xi'an branches",wz:"为政府客户提供密码安全数据中心。成都总部，北京、西安均有分支",g:"🇨🇳",pn:"Chengdu",pz:"成都",hp:"https://www.westone.com.cn"},
  {n:"Shanghai Maxnerva Tech",z:"文文科技",a:"HKEX:1037 · Foxconn Industrial",az:"港股:1037 · 工业富联",f:"Manufacturing-IT-Linked DC",fz:"制造 IT 联动型 DC",h:50,c:85,p:6,w:"Foxconn-affiliated. DCs supporting smart manufacturing in Shanghai, Shenzhen, Zhengzhou",wz:"富士康旗下。上海、深圳、郑州的数据中心服务于智能制造",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.maxnerva.com"},
  {n:"NetDragon Maxnerva (Cloud Music)",z:"网龙华渔",a:"HKEX:777 (NetDragon parent)",az:"港股:777（网龙母公司）",f:"Education Cloud + DC",fz:"教育云 + 数据中心",h:46,c:55,p:4,w:"Fuzhou Software Park anchor. DCs serve NetDragon's education + gaming cloud",wz:"福州软件园锚定。数据中心承载网龙教育与游戏云业务",g:"🇨🇳",pn:"Fuzhou",pz:"福州",hp:"https://www.nd.com.cn"},
  {n:"Beijing Wendao Technology",z:"文道云联",a:"Private",az:"民营",f:"Mid-Market Retail Colocation",fz:"中端零售型主机托管",h:45,c:60,p:5,w:"Boutique retail colocation. Beijing Daxing + Hebei Yanjiao",wz:"精品零售型主机托管。北京大兴 + 河北燕郊",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.wendao.com"},
  {n:"Energy China DC",z:"中国能建数据",a:"SHSE:601868 (Energy China)",az:"沪证:601868（中国能建）",f:"Power-Linked Greenfield DC",fz:"电力联动型新建 DC",h:48,c:120,p:5,w:"Co-locates with Energy China power assets. Greenfield campuses in Inner Mongolia, Ningxia, Sichuan",wz:"与中国能建电力资产协同。在内蒙古、宁夏、四川推进新建园区",g:"🇨🇳",pn:"Beijing",pz:"北京",hp:"https://www.ceec.net.cn"},
  {n:"Yangtze Industrial DC",z:"长江产业数据",a:"Yangtze River Industrial Investment",az:"长江产业投资集团",f:"Hubei Provincial DC",fz:"湖北省属 DC",h:44,c:70,p:4,w:"Wuhan East Lake High-Tech Zone anchor. Hubei provincial cloud + IDC",wz:"武汉东湖高新区锚定。湖北省属云 + IDC",g:"🇨🇳",pn:"Wuhan",pz:"武汉",hp:"https://www.cjcyi.com"},

  // === Tier 3: Foreign / JV ===
  {n:"Equinix China (MC1-MC3)",z:"Equinix 中国",a:"Equinix · Mitsui-led JV",az:"Equinix · 三井合资",f:"Foreign-Standard Carrier Hotel",fz:"外资标准电信枢纽",h:62,c:75,p:4,w:"Acquired Mitsubishi/Mitsui's Bit-isle assets. Premier MC1, MC2, MC3 in Shanghai (Pudong)",wz:"收购三井Bit-isle资产。旗舰 MC1、MC2、MC3 位于上海浦东",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.equinix.com"},
  {n:"Vantage Data Centers China",z:"Vantage 中国",a:"Vantage Data Centers · DigitalBridge",az:"Vantage · DigitalBridge",f:"Hyperscale Greenfield (foreign)",fz:"超大规模新建园区（外资）",h:56,c:90,p:3,w:"DigitalBridge-backed. Hyperscale campuses in Inner Mongolia (Hohhot) + Hong Kong (HKG-1)",wz:"DigitalBridge 投资。超大规模园区位于内蒙古呼和浩特与香港（HKG-1）",g:"🇭🇰",pn:"Hong Kong",pz:"香港",hp:"https://vantage-dc.com"},
  {n:"Global Switch Hong Kong",z:"环球开关 香港",a:"Global Switch (Jiangsu Shagang)",az:"Global Switch（江苏沙钢）",f:"Wholesale Carrier Hotel",fz:"批发型电信枢纽",h:54,c:60,p:2,w:"Tseung Kwan O (TKO) campus. Owned by Jiangsu Shagang since 2017",wz:"将军澳园区。2017 年起由江苏沙钢控股",g:"🇭🇰",pn:"Hong Kong",pz:"香港",hp:"https://www.globalswitch.com"},
  {n:"GLP China Data Centers",z:"普洛斯中国数据中心",a:"GLP · GIC + Hillhouse",az:"普洛斯 · GIC + 高瓴",f:"Logistics-Site DC Conversion",fz:"物流场地 DC 转化",h:58,c:160,p:8,w:"Leveraging logistics-park land. Anchor in Shanghai (Lin-gang), Guangzhou, Suzhou, Kunshan, Tianjin",wz:"借力物流园用地。在上海临港、广州、苏州、昆山、天津设有核心园区",g:"🇨🇳",pn:"Shanghai",pz:"上海",hp:"https://www.glp.com"},
];

export const researchers: Researcher[] = _data.map((d, i) => ({
  id: i + 1,
  name_en: d.n, name_zh: d.z,
  affiliation_en: d.a, affiliation_zh: d.az,
  field_en: d.f, field_zh: d.fz,
  h_index: d.h, citations: d.c, papers: d.p,
  notable_work_en: d.w, notable_work_zh: d.wz,
  country: d.g,
  native_province_en: d.pn, native_province_zh: d.pz,
  homepage: d.hp,
}));

export type SortKey = "h_index" | "citations" | "papers";

export function sortResearchers(data: Researcher[], key: SortKey): Researcher[] {
  return [...data].sort((a, b) => b[key] - a[key]);
}
