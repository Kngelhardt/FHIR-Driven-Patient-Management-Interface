import type { Patient } from '../types/patientType';
import './PatientList.css';
import { FhirService } from '../services/fhirService';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const fhirService = new FhirService();

export const PatientList = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [err, setErr] = useState<Error | null>(null);

    useEffect(() => {

        const loadPatients = async() => {
            try {
                setLoading(true);
                const response = await fhirService.fetchPatients();

                if(response) {
                    setPatients(response);
                    return;
                }
                setPatients([]);
            } catch (err) {
                setErr(err as Error);
            } finally {
                setLoading(false);
            }
        };

        loadPatients();
    }, []);

    if (loading) {
        return <div>Loading patients...</div>;
    }

    if (err) {
        return <div>Error loading patients. {err.message}</div>;
    }
    
    return (
        <ul className="patient-list">
            {patients.map((patient: Patient) => (
                <li key={patient.id} className="patient-list-item">
                    {patient.name[0].given.join(' ')} {patient.name[0].family}
                    <Link to={`/patients/${patient.id}`}>View Details</Link>
                </li>
            ))
            }
        </ul>
    );
};