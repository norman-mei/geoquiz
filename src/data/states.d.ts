export type CensusRegion = 'West' | 'Midwest' | 'South' | 'Northeast';
declare const stateMeta: {
    readonly AL: {
        readonly name: "Alabama";
        readonly region: "South";
        readonly capital: "Montgomery";
    };
    readonly AK: {
        readonly name: "Alaska";
        readonly region: "West";
        readonly capital: "Juneau";
    };
    readonly AZ: {
        readonly name: "Arizona";
        readonly region: "West";
        readonly capital: "Phoenix";
    };
    readonly AR: {
        readonly name: "Arkansas";
        readonly region: "South";
        readonly capital: "Little Rock";
    };
    readonly CA: {
        readonly name: "California";
        readonly region: "West";
        readonly capital: "Sacramento";
    };
    readonly CO: {
        readonly name: "Colorado";
        readonly region: "West";
        readonly capital: "Denver";
    };
    readonly CT: {
        readonly name: "Connecticut";
        readonly region: "Northeast";
        readonly capital: "Hartford";
    };
    readonly DE: {
        readonly name: "Delaware";
        readonly region: "South";
        readonly capital: "Dover";
    };
    readonly FL: {
        readonly name: "Florida";
        readonly region: "South";
        readonly capital: "Tallahassee";
    };
    readonly GA: {
        readonly name: "Georgia";
        readonly region: "South";
        readonly capital: "Atlanta";
    };
    readonly HI: {
        readonly name: "Hawaii";
        readonly region: "West";
        readonly capital: "Honolulu";
    };
    readonly ID: {
        readonly name: "Idaho";
        readonly region: "West";
        readonly capital: "Boise";
    };
    readonly IL: {
        readonly name: "Illinois";
        readonly region: "Midwest";
        readonly capital: "Springfield";
    };
    readonly IN: {
        readonly name: "Indiana";
        readonly region: "Midwest";
        readonly capital: "Indianapolis";
    };
    readonly IA: {
        readonly name: "Iowa";
        readonly region: "Midwest";
        readonly capital: "Des Moines";
    };
    readonly KS: {
        readonly name: "Kansas";
        readonly region: "Midwest";
        readonly capital: "Topeka";
    };
    readonly KY: {
        readonly name: "Kentucky";
        readonly region: "South";
        readonly capital: "Frankfort";
    };
    readonly LA: {
        readonly name: "Louisiana";
        readonly region: "South";
        readonly capital: "Baton Rouge";
    };
    readonly ME: {
        readonly name: "Maine";
        readonly region: "Northeast";
        readonly capital: "Augusta";
    };
    readonly MD: {
        readonly name: "Maryland";
        readonly region: "South";
        readonly capital: "Annapolis";
    };
    readonly MA: {
        readonly name: "Massachusetts";
        readonly region: "Northeast";
        readonly capital: "Boston";
    };
    readonly MI: {
        readonly name: "Michigan";
        readonly region: "Midwest";
        readonly capital: "Lansing";
    };
    readonly MN: {
        readonly name: "Minnesota";
        readonly region: "Midwest";
        readonly capital: "Saint Paul";
    };
    readonly MS: {
        readonly name: "Mississippi";
        readonly region: "South";
        readonly capital: "Jackson";
    };
    readonly MO: {
        readonly name: "Missouri";
        readonly region: "Midwest";
        readonly capital: "Jefferson City";
    };
    readonly MT: {
        readonly name: "Montana";
        readonly region: "West";
        readonly capital: "Helena";
    };
    readonly NE: {
        readonly name: "Nebraska";
        readonly region: "Midwest";
        readonly capital: "Lincoln";
    };
    readonly NV: {
        readonly name: "Nevada";
        readonly region: "West";
        readonly capital: "Carson City";
    };
    readonly NH: {
        readonly name: "New Hampshire";
        readonly region: "Northeast";
        readonly capital: "Concord";
    };
    readonly NJ: {
        readonly name: "New Jersey";
        readonly region: "Northeast";
        readonly capital: "Trenton";
    };
    readonly NM: {
        readonly name: "New Mexico";
        readonly region: "West";
        readonly capital: "Santa Fe";
    };
    readonly NY: {
        readonly name: "New York";
        readonly region: "Northeast";
        readonly capital: "Albany";
    };
    readonly NC: {
        readonly name: "North Carolina";
        readonly region: "South";
        readonly capital: "Raleigh";
    };
    readonly ND: {
        readonly name: "North Dakota";
        readonly region: "Midwest";
        readonly capital: "Bismarck";
    };
    readonly OH: {
        readonly name: "Ohio";
        readonly region: "Midwest";
        readonly capital: "Columbus";
    };
    readonly OK: {
        readonly name: "Oklahoma";
        readonly region: "South";
        readonly capital: "Oklahoma City";
    };
    readonly OR: {
        readonly name: "Oregon";
        readonly region: "West";
        readonly capital: "Salem";
    };
    readonly PA: {
        readonly name: "Pennsylvania";
        readonly region: "Northeast";
        readonly capital: "Harrisburg";
    };
    readonly RI: {
        readonly name: "Rhode Island";
        readonly region: "Northeast";
        readonly capital: "Providence";
    };
    readonly SC: {
        readonly name: "South Carolina";
        readonly region: "South";
        readonly capital: "Columbia";
    };
    readonly SD: {
        readonly name: "South Dakota";
        readonly region: "Midwest";
        readonly capital: "Pierre";
    };
    readonly TN: {
        readonly name: "Tennessee";
        readonly region: "South";
        readonly capital: "Nashville";
    };
    readonly TX: {
        readonly name: "Texas";
        readonly region: "South";
        readonly capital: "Austin";
    };
    readonly UT: {
        readonly name: "Utah";
        readonly region: "West";
        readonly capital: "Salt Lake City";
    };
    readonly VT: {
        readonly name: "Vermont";
        readonly region: "Northeast";
        readonly capital: "Montpelier";
    };
    readonly VA: {
        readonly name: "Virginia";
        readonly region: "South";
        readonly capital: "Richmond";
    };
    readonly WA: {
        readonly name: "Washington";
        readonly region: "West";
        readonly capital: "Olympia";
    };
    readonly WV: {
        readonly name: "West Virginia";
        readonly region: "South";
        readonly capital: "Charleston";
    };
    readonly WI: {
        readonly name: "Wisconsin";
        readonly region: "Midwest";
        readonly capital: "Madison";
    };
    readonly WY: {
        readonly name: "Wyoming";
        readonly region: "West";
        readonly capital: "Cheyenne";
    };
};
export type StateCode = keyof typeof stateMeta;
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
export declare const states: StateShape[];
export declare const stateLookup: {
    [k: string]: StateShape;
};
export declare const mapDimensions: {
    width: number;
    height: number;
};
export declare const regionsOrder: CensusRegion[];
export declare const allStateCodes: StateCode[];
export {};
