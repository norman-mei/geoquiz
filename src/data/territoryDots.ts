export type TerritoryCode =
  | 'DC'
  | 'PR'
  | 'VI'
  | 'GU'
  | 'MP'
  | 'AS'
  | 'BK'
  | 'HL'
  | 'JV'
  | 'JT'
  | 'KG'
  | 'MW'
  | 'NZ'
  | 'PL'
  | 'WK'
  | 'BN'
  | 'SR';

export type TerritoryDot = {
  code: TerritoryCode;
  coordinates: [number, number];
};

export const territoryDots: TerritoryDot[] = [
  { code: 'DC', coordinates: [-77.0369, 38.9072] },
  { code: 'PR', coordinates: [-66.5901, 18.2208] },
  { code: 'VI', coordinates: [-64.8963, 18.3358] },
  { code: 'GU', coordinates: [144.7937, 13.4443] },
  { code: 'MP', coordinates: [145.6739, 15.0979] },
  { code: 'AS', coordinates: [-170.702, -14.2756] },
  { code: 'BK', coordinates: [-176.479, 0.193] },
  { code: 'HL', coordinates: [-176.638, 0.811] },
  { code: 'JV', coordinates: [-159.996, -0.374] },
  { code: 'JT', coordinates: [-169.534, 16.729] },
  { code: 'KG', coordinates: [-162.397, 6.392] },
  { code: 'MW', coordinates: [-177.372, 28.201] },
  { code: 'NZ', coordinates: [-75.015, 18.410] },
  { code: 'PL', coordinates: [-162.064, 5.888] },
  { code: 'WK', coordinates: [166.649, 19.279] },
  { code: 'BN', coordinates: [-78.635, 15.783] },
  { code: 'SR', coordinates: [-79.315, 15.817] },
];
