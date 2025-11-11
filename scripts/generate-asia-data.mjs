#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'src', 'data');

const provincesGeoPath = path.join(rootDir, 'China Province.geojson');
const prefecturesGeoPath = path.join(rootDir, 'prefectures.geojson');

const provincesGeo = JSON.parse(readFileSync(provincesGeoPath, 'utf8'));
const prefecturesGeo = JSON.parse(readFileSync(prefecturesGeoPath, 'utf8'));

const round = (value) => (Number.isFinite(value) ? Number(value.toFixed(4)) : null);
const roundPair = (coords) => {
  if (!Array.isArray(coords) || coords.length < 2) return null;
  const [lng, lat] = coords;
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  return [round(lng), round(lat)];
};

const flattenPositions = (coords, acc = []) => {
  if (!Array.isArray(coords)) return acc;
  if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
    acc.push(coords);
    return acc;
  }
  coords.forEach((item) => flattenPositions(item, acc));
  return acc;
};

const centroidFromGeometry = (geometry) => {
  if (!geometry) return null;
  const positions = flattenPositions(geometry.coordinates, []);
  if (!positions.length) return null;
  let minLng = Infinity;
  let maxLng = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;
  positions.forEach(([lng, lat]) => {
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  });
  if (!Number.isFinite(minLng) || !Number.isFinite(maxLng) || !Number.isFinite(minLat) || !Number.isFinite(maxLat)) {
    return null;
  }
  return [round((minLng + maxLng) / 2), round((minLat + maxLat) / 2)];
};

const chinaMeta = [
  { nativeName: '新疆', code: 'CN-XJ', name: 'Xinjiang', region: 'Northwest', capital: 'Urumqi', capitalCoordinates: [87.6168, 43.8256] },
  { nativeName: '西藏', code: 'CN-XZ', name: 'Tibet', region: 'Southwest', capital: 'Lhasa', capitalCoordinates: [91.1322, 29.6604] },
  { nativeName: '内蒙古', code: 'CN-NM', name: 'Inner Mongolia', region: 'North', capital: 'Hohhot', capitalCoordinates: [111.751, 40.8415] },
  { nativeName: '青海', code: 'CN-QH', name: 'Qinghai', region: 'Northwest', capital: 'Xining', capitalCoordinates: [101.7782, 36.6171] },
  { nativeName: '四川', code: 'CN-SC', name: 'Sichuan', region: 'Southwest', capital: 'Chengdu', capitalCoordinates: [104.0665, 30.5723] },
  { nativeName: '黑龙江', code: 'CN-HL', name: 'Heilongjiang', region: 'Northeast', capital: 'Harbin', capitalCoordinates: [126.6424, 45.756] },
  { nativeName: '甘肃', code: 'CN-GS', name: 'Gansu', region: 'Northwest', capital: 'Lanzhou', capitalCoordinates: [103.8343, 36.0611] },
  { nativeName: '云南', code: 'CN-YN', name: 'Yunnan', region: 'Southwest', capital: 'Kunming', capitalCoordinates: [102.7097, 25.0462] },
  { nativeName: '广西', code: 'CN-GX', name: 'Guangxi', region: 'Southwest', capital: 'Nanning', capitalCoordinates: [108.3661, 22.817] },
  { nativeName: '湖南', code: 'CN-HN', name: 'Hunan', region: 'Central', capital: 'Changsha', capitalCoordinates: [112.9389, 28.2282] },
  { nativeName: '陕西', code: 'CN-SN', name: 'Shaanxi', region: 'Northwest', capital: "Xi'an", capitalCoordinates: [108.9398, 34.3416] },
  { nativeName: '广东', code: 'CN-GD', name: 'Guangdong', region: 'South', capital: 'Guangzhou', capitalCoordinates: [113.2644, 23.1291] },
  { nativeName: '吉林', code: 'CN-JL', name: 'Jilin', region: 'Northeast', capital: 'Changchun', capitalCoordinates: [125.3245, 43.886] },
  { nativeName: '河北', code: 'CN-HE', name: 'Hebei', region: 'North', capital: 'Shijiazhuang', capitalCoordinates: [114.5149, 38.0428] },
  { nativeName: '湖北', code: 'CN-HB', name: 'Hubei', region: 'Central', capital: 'Wuhan', capitalCoordinates: [114.3054, 30.5931] },
  { nativeName: '贵州', code: 'CN-GZ', name: 'Guizhou', region: 'Southwest', capital: 'Guiyang', capitalCoordinates: [106.6302, 26.647] },
  { nativeName: '山东', code: 'CN-SD', name: 'Shandong', region: 'East', capital: 'Jinan', capitalCoordinates: [117.12, 36.6512] },
  { nativeName: '江西', code: 'CN-JX', name: 'Jiangxi', region: 'Central', capital: 'Nanchang', capitalCoordinates: [115.8582, 28.682] },
  { nativeName: '河南', code: 'CN-HA', name: 'Henan', region: 'Central', capital: 'Zhengzhou', capitalCoordinates: [113.6254, 34.7466] },
  { nativeName: '辽宁', code: 'CN-LN', name: 'Liaoning', region: 'Northeast', capital: 'Shenyang', capitalCoordinates: [123.4315, 41.8057] },
  { nativeName: '山西', code: 'CN-SX', name: 'Shanxi', region: 'North', capital: 'Taiyuan', capitalCoordinates: [112.5492, 37.8706] },
  { nativeName: '安徽', code: 'CN-AH', name: 'Anhui', region: 'East', capital: 'Hefei', capitalCoordinates: [117.2272, 31.8206] },
  { nativeName: '福建', code: 'CN-FJ', name: 'Fujian', region: 'East', capital: 'Fuzhou', capitalCoordinates: [119.2965, 26.0745] },
  { nativeName: '浙江', code: 'CN-ZJ', name: 'Zhejiang', region: 'East', capital: 'Hangzhou', capitalCoordinates: [120.1551, 30.2741] },
  { nativeName: '江苏', code: 'CN-JS', name: 'Jiangsu', region: 'East', capital: 'Nanjing', capitalCoordinates: [118.7965, 32.0584] },
  { nativeName: '重庆', code: 'CN-CQ', name: 'Chongqing', region: 'Southwest', capital: 'Chongqing', capitalCoordinates: [106.5516, 29.563] },
  { nativeName: '宁夏', code: 'CN-NX', name: 'Ningxia', region: 'Northwest', capital: 'Yinchuan', capitalCoordinates: [106.2309, 38.4872] },
  { nativeName: '海南', code: 'CN-HI', name: 'Hainan', region: 'South', capital: 'Haikou', capitalCoordinates: [110.1983, 20.044] },
  { nativeName: '台湾', code: 'CN-TW', name: 'Taiwan', region: 'Island', capital: 'Taipei', capitalCoordinates: [121.5654, 25.033] },
  { nativeName: '北京', code: 'CN-BJ', name: 'Beijing', region: 'North', capital: 'Beijing', capitalCoordinates: [116.4074, 39.9042] },
  { nativeName: '天津', code: 'CN-TJ', name: 'Tianjin', region: 'North', capital: 'Tianjin', capitalCoordinates: [117.3616, 39.3434] },
  { nativeName: '上海', code: 'CN-SH', name: 'Shanghai', region: 'East', capital: 'Shanghai', capitalCoordinates: [121.4737, 31.2304] },
  { nativeName: '香港', code: 'CN-HK', name: 'Hong Kong', region: 'Special', capital: 'Hong Kong', capitalCoordinates: [114.1694, 22.3193] },
  { nativeName: '澳门', code: 'CN-MO', name: 'Macau', region: 'Special', capital: 'Macau', capitalCoordinates: [113.5439, 22.1987] }
];

const japanMeta = [
  { nativeName: '北海道', code: 'JP-01', name: 'Hokkaido', region: 'Hokkaido', capital: 'Sapporo', capitalCoordinates: [141.3545, 43.0621] },
  { nativeName: '青森県', code: 'JP-02', name: 'Aomori', region: 'Tohoku', capital: 'Aomori', capitalCoordinates: [140.74, 40.8246] },
  { nativeName: '岩手県', code: 'JP-03', name: 'Iwate', region: 'Tohoku', capital: 'Morioka', capitalCoordinates: [141.1527, 39.7036] },
  { nativeName: '宮城県', code: 'JP-04', name: 'Miyagi', region: 'Tohoku', capital: 'Sendai', capitalCoordinates: [140.8719, 38.2682] },
  { nativeName: '秋田県', code: 'JP-05', name: 'Akita', region: 'Tohoku', capital: 'Akita', capitalCoordinates: [140.1024, 39.7199] },
  { nativeName: '山形県', code: 'JP-06', name: 'Yamagata', region: 'Tohoku', capital: 'Yamagata', capitalCoordinates: [140.3634, 38.2527] },
  { nativeName: '福島県', code: 'JP-07', name: 'Fukushima', region: 'Tohoku', capital: 'Fukushima', capitalCoordinates: [140.4676, 37.7608] },
  { nativeName: '茨城県', code: 'JP-08', name: 'Ibaraki', region: 'Kanto', capital: 'Mito', capitalCoordinates: [140.4747, 36.3418] },
  { nativeName: '栃木県', code: 'JP-09', name: 'Tochigi', region: 'Kanto', capital: 'Utsunomiya', capitalCoordinates: [139.8828, 36.5551] },
  { nativeName: '群馬県', code: 'JP-10', name: 'Gunma', region: 'Kanto', capital: 'Maebashi', capitalCoordinates: [139.0608, 36.3895] },
  { nativeName: '埼玉県', code: 'JP-11', name: 'Saitama', region: 'Kanto', capital: 'Saitama', capitalCoordinates: [139.6489, 35.8617] },
  { nativeName: '千葉県', code: 'JP-12', name: 'Chiba', region: 'Kanto', capital: 'Chiba', capitalCoordinates: [140.1233, 35.6074] },
  { nativeName: '東京都', code: 'JP-13', name: 'Tokyo', region: 'Kanto', capital: 'Tokyo', capitalCoordinates: [139.6917, 35.6895] },
  { nativeName: '神奈川県', code: 'JP-14', name: 'Kanagawa', region: 'Kanto', capital: 'Yokohama', capitalCoordinates: [139.638, 35.4437] },
  { nativeName: '新潟県', code: 'JP-15', name: 'Niigata', region: 'Chubu', capital: 'Niigata', capitalCoordinates: [139.0232, 37.9161] },
  { nativeName: '富山県', code: 'JP-16', name: 'Toyama', region: 'Chubu', capital: 'Toyama', capitalCoordinates: [137.2137, 36.6953] },
  { nativeName: '石川県', code: 'JP-17', name: 'Ishikawa', region: 'Chubu', capital: 'Kanazawa', capitalCoordinates: [136.6562, 36.5613] },
  { nativeName: '福井県', code: 'JP-18', name: 'Fukui', region: 'Chubu', capital: 'Fukui', capitalCoordinates: [136.2216, 36.0649] },
  { nativeName: '山梨県', code: 'JP-19', name: 'Yamanashi', region: 'Chubu', capital: 'Kofu', capitalCoordinates: [138.5684, 35.662] },
  { nativeName: '長野県', code: 'JP-20', name: 'Nagano', region: 'Chubu', capital: 'Nagano', capitalCoordinates: [138.1812, 36.6513] },
  { nativeName: '岐阜県', code: 'JP-21', name: 'Gifu', region: 'Chubu', capital: 'Gifu', capitalCoordinates: [136.76, 35.4233] },
  { nativeName: '静岡県', code: 'JP-22', name: 'Shizuoka', region: 'Chubu', capital: 'Shizuoka', capitalCoordinates: [138.3831, 34.9756] },
  { nativeName: '愛知県', code: 'JP-23', name: 'Aichi', region: 'Chubu', capital: 'Nagoya', capitalCoordinates: [136.9066, 35.1815] },
  { nativeName: '三重県', code: 'JP-24', name: 'Mie', region: 'Kansai', capital: 'Tsu', capitalCoordinates: [136.5086, 34.7303] },
  { nativeName: '滋賀県', code: 'JP-25', name: 'Shiga', region: 'Kansai', capital: 'Otsu', capitalCoordinates: [135.8546, 35.0139] },
  { nativeName: '京都府', code: 'JP-26', name: 'Kyoto', region: 'Kansai', capital: 'Kyoto', capitalCoordinates: [135.7681, 35.0116] },
  { nativeName: '大阪府', code: 'JP-27', name: 'Osaka', region: 'Kansai', capital: 'Osaka', capitalCoordinates: [135.5023, 34.6937] },
  { nativeName: '兵庫県', code: 'JP-28', name: 'Hyogo', region: 'Kansai', capital: 'Kobe', capitalCoordinates: [135.1955, 34.6901] },
  { nativeName: '奈良県', code: 'JP-29', name: 'Nara', region: 'Kansai', capital: 'Nara', capitalCoordinates: [135.8049, 34.6851] },
  { nativeName: '和歌山県', code: 'JP-30', name: 'Wakayama', region: 'Kansai', capital: 'Wakayama', capitalCoordinates: [135.1675, 34.2305] },
  { nativeName: '鳥取県', code: 'JP-31', name: 'Tottori', region: 'Chugoku', capital: 'Tottori', capitalCoordinates: [134.2383, 35.5039] },
  { nativeName: '島根県', code: 'JP-32', name: 'Shimane', region: 'Chugoku', capital: 'Matsue', capitalCoordinates: [133.0505, 35.4723] },
  { nativeName: '岡山県', code: 'JP-33', name: 'Okayama', region: 'Chugoku', capital: 'Okayama', capitalCoordinates: [133.9344, 34.6551] },
  { nativeName: '広島県', code: 'JP-34', name: 'Hiroshima', region: 'Chugoku', capital: 'Hiroshima', capitalCoordinates: [132.4553, 34.3853] },
  { nativeName: '山口県', code: 'JP-35', name: 'Yamaguchi', region: 'Chugoku', capital: 'Yamaguchi', capitalCoordinates: [131.4714, 34.185] },
  { nativeName: '徳島県', code: 'JP-36', name: 'Tokushima', region: 'Shikoku', capital: 'Tokushima', capitalCoordinates: [134.5594, 34.0703] },
  { nativeName: '香川県', code: 'JP-37', name: 'Kagawa', region: 'Shikoku', capital: 'Takamatsu', capitalCoordinates: [134.0434, 34.3428] },
  { nativeName: '愛媛県', code: 'JP-38', name: 'Ehime', region: 'Shikoku', capital: 'Matsuyama', capitalCoordinates: [132.7657, 33.839] },
  { nativeName: '高知県', code: 'JP-39', name: 'Kochi', region: 'Shikoku', capital: 'Kochi', capitalCoordinates: [133.5311, 33.5587] },
  { nativeName: '福岡県', code: 'JP-40', name: 'Fukuoka', region: 'Kyushu', capital: 'Fukuoka', capitalCoordinates: [130.4017, 33.5904] },
  { nativeName: '佐賀県', code: 'JP-41', name: 'Saga', region: 'Kyushu', capital: 'Saga', capitalCoordinates: [130.2988, 33.2494] },
  { nativeName: '長崎県', code: 'JP-42', name: 'Nagasaki', region: 'Kyushu', capital: 'Nagasaki', capitalCoordinates: [129.8737, 32.7503] },
  { nativeName: '熊本県', code: 'JP-43', name: 'Kumamoto', region: 'Kyushu', capital: 'Kumamoto', capitalCoordinates: [130.7417, 32.8031] },
  { nativeName: '大分県', code: 'JP-44', name: 'Oita', region: 'Kyushu', capital: 'Oita', capitalCoordinates: [131.6126, 33.2396] },
  { nativeName: '宮崎県', code: 'JP-45', name: 'Miyazaki', region: 'Kyushu', capital: 'Miyazaki', capitalCoordinates: [131.4202, 31.9077] },
  { nativeName: '鹿児島県', code: 'JP-46', name: 'Kagoshima', region: 'Kyushu', capital: 'Kagoshima', capitalCoordinates: [130.5571, 31.5966] },
  { nativeName: '沖縄県', code: 'JP-47', name: 'Okinawa', region: 'Kyushu & Okinawa', capital: 'Naha', capitalCoordinates: [127.6792, 26.2124] }
];

const provinceFeatureMap = new Map(provincesGeo.features.map((feature) => [feature.properties?.name, feature]));
const prefectureFeatureMap = new Map(prefecturesGeo.features.map((feature) => [feature.properties?.P, feature]));

const chinaProvinces = chinaMeta.flatMap((meta) => {
  const feature = provinceFeatureMap.get(meta.nativeName);
  if (!feature) {
    console.warn(`Missing feature for province ${meta.nativeName}`);
    return [];
  }
  const cpCoords = roundPair(feature.properties?.cp);
  const coordinates = cpCoords ?? centroidFromGeometry(feature.geometry);
  if (!coordinates) {
    console.warn(`Missing coordinates for province ${meta.nativeName}`);
    return [];
  }
  return [
    {
      code: meta.code,
      name: meta.name,
      nativeName: meta.nativeName,
      region: meta.region,
      capital: meta.capital,
      coordinates,
      capitalCoordinates: roundPair(meta.capitalCoordinates) ?? meta.capitalCoordinates,
    },
  ];
});

const chinaCapitals = chinaProvinces.map((province) => ({
  code: province.code,
  city: province.capital,
  province: province.name,
  region: province.region,
  coordinates: province.capitalCoordinates,
}));

const japanPrefectures = japanMeta.flatMap((meta) => {
  const feature = prefectureFeatureMap.get(meta.nativeName);
  if (!feature) {
    console.warn(`Missing feature for prefecture ${meta.nativeName}`);
    return [];
  }
  const coordinates = centroidFromGeometry(feature.geometry);
  if (!coordinates) {
    console.warn(`Missing coordinates for prefecture ${meta.nativeName}`);
    return [];
  }
  return [
    {
      code: meta.code,
      name: meta.name,
      nativeName: meta.nativeName,
      region: meta.region,
      capital: meta.capital,
      coordinates,
      capitalCoordinates: roundPair(meta.capitalCoordinates) ?? meta.capitalCoordinates,
    },
  ];
});

const japanCapitals = japanPrefectures.map((pref) => ({
  code: pref.code,
  city: pref.capital,
  prefecture: pref.name,
  region: pref.region,
  coordinates: pref.capitalCoordinates,
}));

mkdirSync(dataDir, { recursive: true });

const banner = '// Auto-generated by scripts/generate-asia-data.mjs. Do not edit manually.\n';

const chinaTs = `${banner}\nexport type ChinaProvince = {\n  code: string;\n  name: string;\n  nativeName: string;\n  region: string;\n  capital: string;\n  coordinates: [number, number];\n  capitalCoordinates: [number, number];\n};\n\nexport type ChinaProvinceCapital = {\n  code: string;\n  city: string;\n  province: string;\n  region: string;\n  coordinates: [number, number];\n};\n\nexport const chinaProvinces: ChinaProvince[] = ${JSON.stringify(chinaProvinces, null, 2)};\n\nexport const chinaProvinceCapitals: ChinaProvinceCapital[] = ${JSON.stringify(chinaCapitals, null, 2)};\n`;

const japanTs = `${banner}\nexport type JapanPrefecture = {\n  code: string;\n  name: string;\n  nativeName: string;\n  region: string;\n  capital: string;\n  coordinates: [number, number];\n  capitalCoordinates: [number, number];\n};\n\nexport type JapanPrefectureCapital = {\n  code: string;\n  city: string;\n  prefecture: string;\n  region: string;\n  coordinates: [number, number];\n};\n\nexport const japanPrefectures: JapanPrefecture[] = ${JSON.stringify(japanPrefectures, null, 2)};\n\nexport const japanPrefectureCapitals: JapanPrefectureCapital[] = ${JSON.stringify(japanCapitals, null, 2)};\n`;

writeFileSync(path.join(dataDir, 'chinaRegions.ts'), chinaTs);
writeFileSync(path.join(dataDir, 'japanPrefectures.ts'), japanTs);

console.log(`Generated ${chinaProvinces.length} China provinces and ${japanPrefectures.length} Japan prefectures.`);
