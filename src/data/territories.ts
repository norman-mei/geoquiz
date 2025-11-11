import { territoryDots, type TerritoryCode } from './territoryDots';

export type Territory = {
  code: TerritoryCode;
  name: string;
  region: string;
  abbreviation: string;
  capital?: string;
  coordinates: [number, number];
  category: 'Federal District' | 'Caribbean' | 'Pacific';
};

const territoryMeta: Record<
  TerritoryCode,
  {
    name: string;
    region: string;
    abbreviation: string;
    category: Territory['category'];
    capital?: string;
  }
> = {
  DC: { name: 'Washington, DC', region: 'Capital Region', abbreviation: 'DC', category: 'Federal District' },
  PR: { name: 'Puerto Rico', region: 'Caribbean', abbreviation: 'PR', category: 'Caribbean', capital: 'San Juan' },
  VI: { name: 'U.S. Virgin Islands', region: 'Caribbean', abbreviation: 'VI', category: 'Caribbean', capital: 'Charlotte Amalie' },
  GU: { name: 'Guam', region: 'Micronesia', abbreviation: 'GU', category: 'Pacific', capital: 'Hagatna' },
  MP: { name: 'Northern Mariana Islands', region: 'Micronesia', abbreviation: 'MP', category: 'Pacific', capital: 'Saipan' },
  AS: { name: 'American Samoa', region: 'Polynesia', abbreviation: 'AS', category: 'Pacific', capital: 'Pago Pago' },
  BK: { name: 'Baker Island', region: 'Central Pacific', abbreviation: 'BK', category: 'Pacific' },
  HL: { name: 'Howland Island', region: 'Central Pacific', abbreviation: 'HL', category: 'Pacific' },
  JV: { name: 'Jarvis Island', region: 'Central Pacific', abbreviation: 'JV', category: 'Pacific' },
  JT: { name: 'Johnston Atoll', region: 'North Pacific', abbreviation: 'JT', category: 'Pacific' },
  KG: { name: 'Kingman Reef', region: 'North Pacific', abbreviation: 'KG', category: 'Pacific' },
  MW: { name: 'Midway Atoll', region: 'North Pacific', abbreviation: 'MW', category: 'Pacific' },
  NZ: { name: 'Navassa Island', region: 'Caribbean', abbreviation: 'NZ', category: 'Caribbean' },
  PL: { name: 'Palmyra Atoll', region: 'Central Pacific', abbreviation: 'PL', category: 'Pacific' },
  WK: { name: 'Wake Island', region: 'North Pacific', abbreviation: 'WK', category: 'Pacific' },
  BN: { name: 'Bajo Nuevo Bank', region: 'Caribbean', abbreviation: 'BN', category: 'Caribbean' },
  SR: { name: 'Serranilla Bank', region: 'Caribbean', abbreviation: 'SR', category: 'Caribbean' },
};

const coordinatesByCode = Object.fromEntries(territoryDots.map((dot) => [dot.code, dot.coordinates])) as Record<
  TerritoryCode,
  [number, number]
>;

const bonusCodes: TerritoryCode[] = ['DC', 'PR', 'VI', 'GU', 'MP', 'BK', 'HL', 'JV', 'JT', 'KG', 'MW', 'NZ', 'PL', 'WK', 'BN', 'SR'];
const inhabitedCapitalCodes: TerritoryCode[] = ['PR', 'VI', 'GU', 'MP', 'AS'];

const makeTerritory = (code: TerritoryCode): Territory => {
  const base = territoryMeta[code];
  return {
    code,
    name: base.name,
    region: base.region,
    abbreviation: base.abbreviation,
    capital: base.capital,
    coordinates: coordinatesByCode[code],
    category: base.category,
  };
};

export const bonusTerritories: Territory[] = bonusCodes.map(makeTerritory);
export const inhabitedTerritories: Territory[] = inhabitedCapitalCodes.map(makeTerritory);
