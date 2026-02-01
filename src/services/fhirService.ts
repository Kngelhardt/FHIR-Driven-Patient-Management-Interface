import type { Patient } from "../types/patientType";

const MOCK_PATIENTS: Patient[] = [
  {
    resourceType: "Patient",
    id: "patient1",
    name: [
      {
        use: "official",
        family: "Davis",
        given: ["Alice"]
      }
    ],
    gender: "female",
    birthDate: "1978-03-09",
    address: [
      {
        use: "home",
        line: ["321 Pine St"],
        city: "Gotham",
        state: "NJ",
        postalCode: "07001"
      }
    ]
  },
  {
    resourceType: "Patient",
    id: "patient2",
    name: [
      {
        use: "official",
        family: "Doe",
        given: ["John"]
      }
    ],
    gender: "male",
    birthDate: "1980-04-01",
    address: [
      {
        use: "home",
        line: ["123 Main St"],
        city: "Somewhere",
        state: "CA",
        postalCode: "90210"
      }
    ]
  },
  {
    resourceType: "Patient",
    id: "patient3",
    name: [
      {
        use: "official",
        family: "Johnson",
        given: ["Robert"]
      }
    ],
    gender: "male",
    birthDate: "1990-12-15",
    address: [
      {
        use: "home",
        line: ["789 Oak St"],
        city: "Metropolis",
        state: "NY",
        postalCode: "10001"
      }
    ]
  },
];

export class FhirService {
  public fetchPatients = (): Patient[] => {
    return MOCK_PATIENTS;
  }
    
  public fetchPatientById = (patientId: string): Patient | null => {
    return MOCK_PATIENTS.find(patient => patient.id === patientId) || null;
  }
}