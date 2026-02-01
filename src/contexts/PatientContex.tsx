import { createContext, useContext } from "react";
import type { PatientContextType } from "../types/contextTypes";

export const PatientContext = createContext<PatientContextType | null>(null);

export const usePatientContext = () => {
    const context = useContext(PatientContext);
    
    if (context === null) {
        throw new Error('usePatientContext must be used within a PatientProvider');
    }
    
    return context;
};