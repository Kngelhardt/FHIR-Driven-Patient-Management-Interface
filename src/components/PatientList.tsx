import { useEffect,  } from 'react';
import { Link } from 'react-router-dom';
import type { Patient } from '../types/patientType';
import { usePatientContext } from '../contexts/PatientContex';
import './PatientList.css';

export const PatientList = () => {
    const { fetchPatients, patients, loading, error } = usePatientContext();

    useEffect(() => {
        fetchPatients();
    }, [fetchPatients]);

    if (loading) {
        return <div>Loading patients...</div>;
    }

    if (error) {
        return <div>Error loading patients: {error}</div>;
    }
  
    return (
        <>
            <h2>Patient Overview</h2>
            <ul className="patient-list">
                {patients.map((patient: Patient) => (
                    <li key={patient.id} className="patient-list-item">
                        <div>
                            {patient.name[0].given} {patient.name[0].family}
                        </div>
                        <Link to={`/patients/${patient.id}`}>View Details</Link>
                    </li>
                ))
                }
            </ul>
        </>
    );
};