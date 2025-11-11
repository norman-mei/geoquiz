import { states } from './states';
import { bonusTerritories, inhabitedTerritories } from './territories';
import { worldCountries } from './worldCountries';
import { worldCapitals } from './worldCapitals';
import { chinaProvinces, chinaProvinceCapitals } from './chinaRegions';
import { japanPrefectures, japanPrefectureCapitals } from './japanPrefectures';
import { russiaSubjects, russiaSubjectCapitals } from './russiaSubjects';
import { mexicoStates, mexicoStateCapitals } from './mexicoStates';
import { brazilStates, brazilStateCapitals } from './brazilStates';
import { koreaProvinces, koreaProvinceCapitals } from './koreaRegions';
const mapTerritoryToItem = (territory, kind) => ({
    code: territory.code,
    prompt: kind === 'territory-capital' ? territory.capital ?? territory.name : territory.name,
    primaryHint: kind === 'territory-capital' ? territory.name : territory.abbreviation,
    secondaryHint: kind === 'territory-capital' ? territory.abbreviation : territory.region,
    region: territory.region,
    domain: 'territories',
    kind,
});
const stateItems = states.map((state) => ({
    code: state.code,
    prompt: state.name,
    primaryHint: state.code,
    secondaryHint: state.region,
    region: state.region,
    domain: 'states',
    kind: 'state',
}));
const bonusTerritoryItems = bonusTerritories.map((territory) => mapTerritoryToItem(territory, 'territory'));
const stateCapitalItems = states.map((state) => ({
    code: state.code,
    prompt: state.capital,
    primaryHint: state.name,
    secondaryHint: state.code,
    region: state.region,
    domain: 'states',
    kind: 'state-capital',
}));
const territoryCapitalItems = inhabitedTerritories.map((territory) => mapTerritoryToItem(territory, 'territory-capital'));
const worldCountryItems = worldCountries.map((country) => ({
    code: country.code,
    prompt: country.name,
    primaryHint: country.code,
    secondaryHint: country.region,
    region: country.region,
    domain: 'world-countries',
    kind: 'world-country',
}));
const worldCapitalItems = worldCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.country,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'world-capitals',
    kind: 'world-capital',
}));
const chinaProvinceItems = chinaProvinces.map((province) => ({
    code: province.code,
    prompt: province.name,
    primaryHint: province.nativeName,
    secondaryHint: province.region,
    region: province.region,
    domain: 'china-provinces',
    kind: 'china-province',
}));
const chinaCapitalItems = chinaProvinceCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.province,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'china-capitals',
    kind: 'china-capital',
}));
const japanPrefectureItems = japanPrefectures.map((prefecture) => ({
    code: prefecture.code,
    prompt: prefecture.name,
    primaryHint: prefecture.nativeName,
    secondaryHint: prefecture.region,
    region: prefecture.region,
    domain: 'japan-prefectures',
    kind: 'japan-prefecture',
}));
const japanCapitalItems = japanPrefectureCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.prefecture,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'japan-capitals',
    kind: 'japan-capital',
}));
const russiaSubjectItems = russiaSubjects.map((subject) => ({
    code: subject.code,
    prompt: subject.name,
    primaryHint: subject.nativeName,
    secondaryHint: subject.region,
    region: subject.region,
    domain: 'russia-subjects',
    kind: 'russia-subject',
}));
const russiaCapitalItems = russiaSubjectCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.subject,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'russia-capitals',
    kind: 'russia-capital',
}));
const mexicoStateItems = mexicoStates.map((state) => ({
    code: state.code,
    prompt: state.name,
    primaryHint: state.nativeName,
    secondaryHint: state.region,
    region: state.region,
    domain: 'mexico-states',
    kind: 'mexico-state',
}));
const mexicoCapitalItems = mexicoStateCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.state,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'mexico-capitals',
    kind: 'mexico-capital',
}));
const brazilStateItems = brazilStates.map((state) => ({
    code: state.code,
    prompt: state.name,
    primaryHint: state.nativeName,
    secondaryHint: state.region,
    region: state.region,
    domain: 'brazil-states',
    kind: 'brazil-state',
}));
const brazilCapitalItems = brazilStateCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.state,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'brazil-capitals',
    kind: 'brazil-capital',
}));
const koreaProvinceItems = koreaProvinces.map((province) => ({
    code: province.code,
    prompt: province.name,
    primaryHint: province.nativeName,
    secondaryHint: province.region,
    region: province.region,
    domain: 'korea-provinces',
    kind: 'korea-province',
}));
const koreaCapitalItems = koreaProvinceCapitals.map((capital) => ({
    code: capital.code,
    prompt: capital.city,
    primaryHint: capital.province,
    secondaryHint: capital.region,
    region: capital.region,
    domain: 'korea-capitals',
    kind: 'korea-capital',
}));
export const questionSetConfigs = {
    states: {
        id: 'states',
        label: '50 States',
        description: 'Classic outline hunt for every state.',
        unitLabel: 'states',
        domain: 'states',
        items: stateItems,
    },
    'bonus-territories': {
        id: 'bonus-territories',
        label: 'Bonus Territories',
        description: 'Federal district & far-flung U.S. territories.',
        unitLabel: 'locations',
        domain: 'territories',
        items: bonusTerritoryItems,
    },
    'state-capitals': {
        id: 'state-capitals',
        label: 'State Capitals',
        description: 'Name the capital and tap the state it represents.',
        unitLabel: 'capitals',
        domain: 'states',
        items: stateCapitalItems,
    },
    'territory-capitals': {
        id: 'territory-capitals',
        label: 'Territory Capitals',
        description: 'Match the capital cities of the five inhabited territories.',
        unitLabel: 'capitals',
        domain: 'territories',
        items: territoryCapitalItems,
    },
    'world-countries': {
        id: 'world-countries',
        label: 'World Countries',
        description: 'Identify every sovereign nation and dependent territory.',
        unitLabel: 'countries',
        domain: 'world-countries',
        items: worldCountryItems,
    },
    'world-capitals': {
        id: 'world-capitals',
        label: 'World Capitals',
        description: 'Name the capital city and tap it on the globe.',
        unitLabel: 'capitals',
        domain: 'world-capitals',
        items: worldCapitalItems,
    },
    'china-provinces': {
        id: 'china-provinces',
        label: 'China Provinces',
        description: 'Find every provincial-level division of China.',
        unitLabel: 'provinces',
        domain: 'china-provinces',
        items: chinaProvinceItems,
    },
    'china-capitals': {
        id: 'china-capitals',
        label: 'China Provincial Capitals',
        description: 'Match each capital city to its province.',
        unitLabel: 'capitals',
        domain: 'china-capitals',
        items: chinaCapitalItems,
    },
    'japan-prefectures': {
        id: 'japan-prefectures',
        label: 'Japan Prefectures',
        description: 'Identify all 47 Japanese prefectures.',
        unitLabel: 'prefectures',
        domain: 'japan-prefectures',
        items: japanPrefectureItems,
    },
    'japan-capitals': {
        id: 'japan-capitals',
        label: 'Japanese Prefecture Capitals',
        description: 'Name each prefecture capital and tap it on the map.',
        unitLabel: 'capitals',
        domain: 'japan-capitals',
        items: japanCapitalItems,
    },
    'russia-subjects': {
        id: 'russia-subjects',
        label: 'Russian Federal Subjects',
        description: 'Learn all 85 oblasts, krais, republics, and cities.',
        unitLabel: 'subjects',
        domain: 'russia-subjects',
        items: russiaSubjectItems,
    },
    'russia-capitals': {
        id: 'russia-capitals',
        label: 'Russian Administrative Capitals',
        description: 'Match every oblast or republic to its seat of government.',
        unitLabel: 'capitals',
        domain: 'russia-capitals',
        items: russiaCapitalItems,
    },
    'mexico-states': {
        id: 'mexico-states',
        label: 'Mexico States',
        description: 'Pin all 32 Mexican states and the federal district.',
        unitLabel: 'states',
        domain: 'mexico-states',
        items: mexicoStateItems,
    },
    'mexico-capitals': {
        id: 'mexico-capitals',
        label: 'Mexico State Capitals',
        description: 'Name the capital city and tap the correct state.',
        unitLabel: 'capitals',
        domain: 'mexico-capitals',
        items: mexicoCapitalItems,
    },
    'brazil-states': {
        id: 'brazil-states',
        label: 'Brazil States',
        description: 'Cover every Brazilian state from Acre to São Paulo.',
        unitLabel: 'states',
        domain: 'brazil-states',
        items: brazilStateItems,
    },
    'brazil-capitals': {
        id: 'brazil-capitals',
        label: 'Brazil State Capitals',
        description: 'Find each state capital across Brazil’s five regions.',
        unitLabel: 'capitals',
        domain: 'brazil-capitals',
        items: brazilCapitalItems,
    },
    'korea-provinces': {
        id: 'korea-provinces',
        label: 'South Korea Provinces',
        description: 'Spot every province and metropolitan city on the peninsula.',
        unitLabel: 'provinces',
        domain: 'korea-provinces',
        items: koreaProvinceItems,
    },
    'korea-capitals': {
        id: 'korea-capitals',
        label: 'Korean Provincial Capitals',
        description: 'Match provinces to their seats—from Seoul to Seogwipo.',
        unitLabel: 'capitals',
        domain: 'korea-capitals',
        items: koreaCapitalItems,
    },
};
