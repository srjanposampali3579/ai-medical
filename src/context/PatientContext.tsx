import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Patient {
  name: string;
  age: number;
  weight: number;
  height: number;
  phone: string;
  address: string;
  allergies: string[];
  conditions: string[];
  currentMedications: string[];
}

interface PatientContextType {
  currentPatient: Patient | null;
  updatePatient: (patient: Patient) => void;
  createPatient: (patient: Patient) => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);

  const updatePatient = (patient: Patient) => {
    setCurrentPatient(patient);
  };

  const createPatient = (patient: Patient) => {
    setCurrentPatient(patient);
  };

  return (
    <PatientContext.Provider value={{ currentPatient, updatePatient, createPatient }}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatientContext = () => {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error('usePatientContext must be used within a PatientProvider');
  }
  return context;
};