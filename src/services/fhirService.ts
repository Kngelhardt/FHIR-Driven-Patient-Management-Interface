import FhirClient from "fhirclient/lib/FhirClient";;
import type { Patient, PatientsResponse } from "../types/patientType";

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
    private FHIRCLIENT: FhirClient
    private MAX_PATIENT_FETCH: number;

    constructor() {
        this.FHIRCLIENT = new FhirClient("https://cdr.fhirlab.net/fhir");
        this.MAX_PATIENT_FETCH = 10;
    }

    public getMockPatients = (): Patient[] => {
        return MOCK_PATIENTS;
    }
    
    public getMockPatientById = (patientId: string): Patient | null => {
        return MOCK_PATIENTS.find(patient => patient.id === patientId) || null;
    }

    /**
     * fetchPatients - Fetches a list of patients from the FHIR server
     * @param limit - Maximum number of patients to fetch
     * @returns Array of Patient objects
     */
    public fetchPatients = async (limit: number): Promise<Patient[]> => {
        if (limit > this.MAX_PATIENT_FETCH) {
            limit = this.MAX_PATIENT_FETCH;
        }
        
        const patients: Patient[] = [];

        try {
            const bundle: PatientsResponse = await this.FHIRCLIENT.fhirRequest("/Patient", { limit: limit });

            console.log(bundle);

            if (bundle.resourceType === "Bundle" && bundle.entry) {
                for (const entry of bundle.entry) {
                    if (entry.resource.resourceType === "Patient") {
                        patients.push(entry.resource);
                    }
                }
            }
        } catch (error) {
            console.error("Error fetching patients:", error);
        }

        return patients;
    }

    public fetchPatientById = async(patientId: string): Promise<Patient | null> => {
        this.FHIRCLIENT.fhirRequest(`/Patient/${patientId}`)
            .then((patient: Patient) => {
                return patient;
            })
            .catch((error) => {
                console.error(`Error fetching patient with ID ${patientId}:`, error);
                return null;
            });
        return null;
    }
}