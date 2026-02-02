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
                <dt>ID:</dt>
                <dd>{patient.id}</dd>
                <dt>Given name:</dt>
                <dd>{patient.name?.[0]?.given}</dd>
                <dt>Family name:</dt>
                <dd>{patient.name?.[0]?.family}</dd>
                <dt>Name use:</dt>
                <dd>{patient.name?.[0]?.use || 'N/A'}</dd>
                <dt>Gender:</dt>
                <dd>{patient.gender}</dd>
                <dt>Birth Date:</dt>
                <dd>{patient.birthDate instanceof Date ? patient.birthDate.toDateString() : patient.birthDate}</dd>                   
                <dt>Line:</dt>
                <dd>{patient.address[0].line ? patient.address[0].line : 'N/A'}</dd>                
                <dt>City:</dt>
                <dd> {patient.address[0].city ? patient.address[0].city : 'N/A'}</dd>              
                <dt>State:</dt>
                <dd>{patient.address[0].state ? patient.address[0].state : 'N/A'}</dd>
                <dt>Postal Code:</dt>
                <dd>{patient.address[0].postalCode ? patient.address[0].postalCode : 'N/A'}</dd>  
                <dt>Country:</dt>
                <dd>{patient.address[0].country ? patient.address[0].country : 'N/A'}</dd>
                <dt>General Practitioner:</dt>
                <dd>{patient.generalPractitioner?.[0]?.display || 'N/A'}</dd>
            </dl>
            <Link to="/patients">Back to Patient List</Link>
        </div>
    );
};       
