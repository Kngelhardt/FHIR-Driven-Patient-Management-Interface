import type { Patient } from './patientType';

export type PatientContextType = { 
    // State
    patients: Patient[];
    loading: boolean;
    error: string | null;
    
    // Actions
    setPatients: (patients: Patient[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    fetchPatients: () => Promise<void>;
    getPatientById: (id: string) => Patient | null;
}