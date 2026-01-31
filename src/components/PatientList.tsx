import type { Patient } from '../types/patientType';
import './PatientList.css';
import { FhirService } from '../services/fhirService';

export const PatientList = () => {
    const patients: Patient[] = FhirService.fetchPatients();
    // TODO: Implement patient list UI and logic
    // TODO: Implment ERROR handling and loading states
    return (
        <ul className="patient-list">
            {patients.map((patient: Patient) => (
                <li key={patient.id} className="patient-list-item">
                    {patient.name[0].given.join(' ')} {patient.name[0].family}
                </li>
            ))
            }
        </ul>
    );
};