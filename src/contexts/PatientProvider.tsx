import { useState } from 'react';
import type { Patient } from '../types/patientType';
import { FhirService } from '../services/fhirService'; 
import type { PatientContextType } from '../types/contextTypes';
import { PatientContext } from './PatientContex';

const fhirService = new FhirService();

export const PatientProvider = ({ children }: { children: React.ReactNode }) => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [hasFetched, setHasFetched] = useState<boolean>(false);

    const fetchPatients = async () => {
        if (loading || hasFetched) return;

        setLoading(true);
        setError(null);

        try {
            const data = await fhirService.fetchPatients(40);
            setPatients(data);
            setHasFetched(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load patients');
        } finally {
            setLoading(false);
        }
    };

    const getPatientById = (id: string): Patient | null => {
        return patients.find(patient => patient.id === id) || null;
    };

    const value: PatientContextType = {
        patients,
        loading,
        error,
        setPatients,
        setLoading,
        setError,
        fetchPatients,
        getPatientById,
    };

    return (
        <PatientContext.Provider value={value}>
            {children}
        </PatientContext.Provider>
    );
}