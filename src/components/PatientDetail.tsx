import { Link, useParams } from 'react-router-dom';
import { usePatientContext } from '../contexts/PatientContex';
import './PatientDetail.css';
import type { Patient } from '../types/patientType';

export const PatientDetail = () => {
    const { getPatientById, loading, error } = usePatientContext();
    const { id } = useParams<{ id: string }>();

    const patient: Patient | null = id ? getPatientById(id) : null;

    console.log('PatientDetail patient:', patient, id, usePatientContext() );

    if (loading) {
        return (
            <>
                <h2>Patient Details</h2>
                <div>Loading patient details...</div>;
            </>
        );
    }

    if (error || !patient) {
        return (
            <>
                <h2>Patient Details</h2>
                <div>Error loading patient details: {error}</div>
                <Link to="/patients">Back to Patient List</Link>
            </>
        );
    }
    
    return (
        <div className="patient-detail">
            <h2>Patient Details</h2>
            <dl>
                <dt>Name ({patient.name[0].use}):</dt>
                <dd>{patient.name[0].given}</dd>
                <dt>Family Name:</dt>
                <dd>{patient.name[0].family}</dd>
                <dt>Birth Date:</dt>
                <dd>{patient.birthDate}</dd>
                <dt>Gender:</dt>
                <dd>{patient.gender}</dd>
                <dt>Address ({patient.address[0].use}):</dt>
                <dd>{patient.address[0].city}, {patient.address[0].state}</dd>
                <dt>Patient ID:</dt>
                <dd>{patient.id}</dd>
            </dl>
        </div>
    );
};       
