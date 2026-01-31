export type PatientName = {
  use: string;
  family: string;
  given: string[];
}

export type PatientAddress = {
  use: string;
  line: string[];
  city: string;
  state: string;
  postalCode: string;
}

export type Patient = {
  resourceType: "Patient";
  id: string;
  name: PatientName[];
  gender: string;
  birthDate: string;
  address: PatientAddress[];
}