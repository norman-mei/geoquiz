export type RussiaSubject = {
    code: string;
    name: string;
    nativeName: string;
    region: string;
    capital: string;
    coordinates: [number, number];
    capitalCoordinates: [number, number];
};
export type RussiaSubjectCapital = {
    code: string;
    city: string;
    subject: string;
    region: string;
    coordinates: [number, number];
};
export declare const russiaSubjects: RussiaSubject[];
export declare const russiaSubjectCapitals: RussiaSubjectCapital[];
