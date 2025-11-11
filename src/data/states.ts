export type CensusRegion = 'West' | 'Midwest' | 'South' | 'Northeast';

const stateMeta = {
  AL: { name: 'Alabama', region: 'South', capital: 'Montgomery' },
  AK: { name: 'Alaska', region: 'West', capital: 'Juneau' },
  AZ: { name: 'Arizona', region: 'West', capital: 'Phoenix' },
  AR: { name: 'Arkansas', region: 'South', capital: 'Little Rock' },
  CA: { name: 'California', region: 'West', capital: 'Sacramento' },
  CO: { name: 'Colorado', region: 'West', capital: 'Denver' },
  CT: { name: 'Connecticut', region: 'Northeast', capital: 'Hartford' },
  DE: { name: 'Delaware', region: 'South', capital: 'Dover' },
  FL: { name: 'Florida', region: 'South', capital: 'Tallahassee' },
  GA: { name: 'Georgia', region: 'South', capital: 'Atlanta' },
  HI: { name: 'Hawaii', region: 'West', capital: 'Honolulu' },
  ID: { name: 'Idaho', region: 'West', capital: 'Boise' },
  IL: { name: 'Illinois', region: 'Midwest', capital: 'Springfield' },
  IN: { name: 'Indiana', region: 'Midwest', capital: 'Indianapolis' },
  IA: { name: 'Iowa', region: 'Midwest', capital: 'Des Moines' },
  KS: { name: 'Kansas', region: 'Midwest', capital: 'Topeka' },
  KY: { name: 'Kentucky', region: 'South', capital: 'Frankfort' },
  LA: { name: 'Louisiana', region: 'South', capital: 'Baton Rouge' },
  ME: { name: 'Maine', region: 'Northeast', capital: 'Augusta' },
  MD: { name: 'Maryland', region: 'South', capital: 'Annapolis' },
  MA: { name: 'Massachusetts', region: 'Northeast', capital: 'Boston' },
  MI: { name: 'Michigan', region: 'Midwest', capital: 'Lansing' },
  MN: { name: 'Minnesota', region: 'Midwest', capital: 'Saint Paul' },
  MS: { name: 'Mississippi', region: 'South', capital: 'Jackson' },
  MO: { name: 'Missouri', region: 'Midwest', capital: 'Jefferson City' },
  MT: { name: 'Montana', region: 'West', capital: 'Helena' },
  NE: { name: 'Nebraska', region: 'Midwest', capital: 'Lincoln' },
  NV: { name: 'Nevada', region: 'West', capital: 'Carson City' },
  NH: { name: 'New Hampshire', region: 'Northeast', capital: 'Concord' },
  NJ: { name: 'New Jersey', region: 'Northeast', capital: 'Trenton' },
  NM: { name: 'New Mexico', region: 'West', capital: 'Santa Fe' },
  NY: { name: 'New York', region: 'Northeast', capital: 'Albany' },
  NC: { name: 'North Carolina', region: 'South', capital: 'Raleigh' },
  ND: { name: 'North Dakota', region: 'Midwest', capital: 'Bismarck' },
  OH: { name: 'Ohio', region: 'Midwest', capital: 'Columbus' },
  OK: { name: 'Oklahoma', region: 'South', capital: 'Oklahoma City' },
  OR: { name: 'Oregon', region: 'West', capital: 'Salem' },
  PA: { name: 'Pennsylvania', region: 'Northeast', capital: 'Harrisburg' },
  RI: { name: 'Rhode Island', region: 'Northeast', capital: 'Providence' },
  SC: { name: 'South Carolina', region: 'South', capital: 'Columbia' },
  SD: { name: 'South Dakota', region: 'Midwest', capital: 'Pierre' },
  TN: { name: 'Tennessee', region: 'South', capital: 'Nashville' },
  TX: { name: 'Texas', region: 'South', capital: 'Austin' },
  UT: { name: 'Utah', region: 'West', capital: 'Salt Lake City' },
  VT: { name: 'Vermont', region: 'Northeast', capital: 'Montpelier' },
  VA: { name: 'Virginia', region: 'South', capital: 'Richmond' },
  WA: { name: 'Washington', region: 'West', capital: 'Olympia' },
  WV: { name: 'West Virginia', region: 'South', capital: 'Charleston' },
  WI: { name: 'Wisconsin', region: 'Midwest', capital: 'Madison' },
  WY: { name: 'Wyoming', region: 'West', capital: 'Cheyenne' },
} as const;

export type StateCode = keyof typeof stateMeta;

const layoutRows: Array<{ row: number; offset: number; codes: StateCode[] }> = [
  { row: 0, offset: 0, codes: ['WA', 'MT', 'ND', 'MN', 'WI', 'MI', 'VT', 'ME'] },
  { row: 1, offset: 0.4, codes: ['OR', 'ID', 'SD', 'IA', 'IL', 'IN', 'NY', 'NH'] },
  { row: 2, offset: 0.8, codes: ['CA', 'NV', 'WY', 'NE', 'MO', 'KY', 'OH', 'PA', 'MA'] },
  { row: 3, offset: 1.1, codes: ['AZ', 'UT', 'CO', 'KS', 'AR', 'TN', 'WV', 'VA', 'MD', 'NJ', 'CT', 'RI'] },
  { row: 4, offset: 1.4, codes: ['NM', 'OK', 'LA', 'MS', 'AL', 'GA', 'NC', 'SC', 'DE'] },
  { row: 5, offset: 1.8, codes: ['TX', 'FL'] },
  { row: 6, offset: 0, codes: ['AK', 'HI'] },
];

const CELL_WIDTH = 68;
const CELL_HEIGHT = 56;
const BASE_WIDTH = 50;
const BASE_HEIGHT = 38;

const sizeOverrides: Partial<Record<StateCode, { width?: number; height?: number; yShift?: number }>> = {
  CA: { height: 1.2 },
  FL: { width: 1.25, height: 0.75 },
  TX: { width: 1.5, height: 1.15 },
  AK: { width: 1.8, height: 1.5 },
  HI: { width: 1.2 },
  ME: { height: 1.2 },
  MI: { height: 1.15 },
};

export type StateShape = {
  code: StateCode;
  name: (typeof stateMeta)[StateCode]['name'];
  region: CensusRegion;
  capital: (typeof stateMeta)[StateCode]['capital'];
  x: number;
  y: number;
  width: number;
  height: number;
};

export const states: StateShape[] = layoutRows.flatMap(({ row, offset, codes }) =>
  codes.map((code, index) => {
    const meta = stateMeta[code];
    const override = sizeOverrides[code] ?? {};
    const x = (offset + index) * CELL_WIDTH;
    const y = row * CELL_HEIGHT + (override.yShift ?? 0);

    return {
      code,
      name: meta.name,
      capital: meta.capital,
      region: meta.region,
      x,
      y,
      width: BASE_WIDTH * (override.width ?? 1),
      height: BASE_HEIGHT * (override.height ?? 1),
    };
  })
);

export const stateLookup = Object.fromEntries(states.map((state) => [state.code, state]));

export const mapDimensions = {
  width: Math.max(...states.map((state) => state.x + state.width)) + 80,
  height: Math.max(...states.map((state) => state.y + state.height)) + 120,
};

export const regionsOrder: CensusRegion[] = ['West', 'Midwest', 'South', 'Northeast'];

export const allStateCodes: StateCode[] = states.map((state) => state.code);
