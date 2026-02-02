// FHIR Patient Type Definitions derived from https://hl7.org/fhir/patient.html
export type PatientsResponse = {
    resourceType: "Bundle";
    id: string;
    type: string;
    total: number;
    link?: BundleLink[];
    entry?: PatientEntry[];
}

export type BundleLink = {
    relation: string;
    url: string;
}

export type PatientEntry = {
    fullUrl: string;
    resource: PatientResource;
    search?: SearchInfo;
}

export type SearchInfo = {
    mode: string;
}

export type PatientResource = Patient & {
    meta?: Meta;
    identifier?: Identifier[];
    telecom?: Telecom[];
    generalPractitioner?: Reference[];
}

export type Patient = {
    resourceType: "Patient";
    id: string;
    name: HumanName[];
    gender: "male" | "female" | "other" | "unknown";
    birthDate: Date | string;
    address: Address[];
    generalPractitioner?: Reference[];
}

export type HumanName = {
    use: "usual" | "official" | "temp" | "nickname" | "anonymous" | "old" | "maiden";
    family: string;
    given: string[];
    text?: string;
    prefix?: string[];
    suffix?: string[];
    period?: Period;
}

export type Address = {
    use: "home" | "work" | "temp" | "old" | "billing";
    line: string[];
    city: string;
    postalCode: string;
    type?: "postal" | "physical" | "both";
    country?: string;
    text?: string;
    district?: string;
    state?: string;
    period?: Period;
}

export type Period = {
    start: Date;
    end: Date;
}

export type Meta = {
    versionId?: string;
    lastUpdated?: string;
    source?: string;
    profile?: string[];
}

export type Identifier = {
    system?: string;
    value?: string;
}

export type Telecom = {
    system?: "phone" | "fax" | "email" | "pager" | "url" | "sms" | "other";
    value?: string;
    use?: "home" | "work" | "temp" | "old" | "mobile";
}

export type Reference = {
    reference?: string;
    display?: string;
}