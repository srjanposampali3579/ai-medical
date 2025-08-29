import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Drug {
  name: string;
  genericName: string;
  category: string;
  standardDosage: string;
  riskLevel: 'low' | 'medium' | 'high';
  commonInteractions: string[];
  contraindications: string[];
  ageRestrictions?: {
    minAge?: number;
    maxAge?: number;
    specialInstructions?: string;
  };
}

export interface DrugInteraction {
  drugs: string[];
  severity: 'mild' | 'moderate' | 'severe';
  description: string;
  recommendation: string;
}

export interface AnalysisResult {
  drugs: string[];
  interactions: DrugInteraction[];
  dosageRecommendations: any[];
  alternatives: string[];
  timestamp: Date;
}

interface DrugContextType {
  drugDatabase: Record<string, Drug>;
  recentAnalyses: AnalysisResult[];
  analyzePrescription: (drugs: string[], patientAge?: number) => AnalysisResult;
  extractDrugsFromText: (text: string) => string[];
}

const DrugContext = createContext<DrugContextType | undefined>(undefined);

// Mock drug database
const mockDrugDatabase: Record<string, Drug> = {
  aspirin: {
    name: 'Aspirin',
    genericName: 'Acetylsalicylic acid',
    category: 'pain',
    standardDosage: '325-650mg every 4-6 hours',
    riskLevel: 'low',
    commonInteractions: ['Warfarin', 'Ibuprofen', 'Alcohol'],
    contraindications: ['Bleeding disorders', 'Stomach ulcers', 'Children under 16'],
    ageRestrictions: { minAge: 16, specialInstructions: 'Avoid in children due to Reye syndrome risk' }
  },
  warfarin: {
    name: 'Warfarin',
    genericName: 'Warfarin sodium',
    category: 'cardiovascular',
    standardDosage: '2-5mg daily (adjust based on INR)',
    riskLevel: 'high',
    commonInteractions: ['Aspirin', 'Vitamin K', 'Antibiotics', 'NSAIDs'],
    contraindications: ['Active bleeding', 'Pregnancy', 'Severe liver disease']
  },
  ibuprofen: {
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    category: 'pain',
    standardDosage: '200-400mg every 4-6 hours',
    riskLevel: 'medium',
    commonInteractions: ['Aspirin', 'Warfarin', 'ACE inhibitors'],
    contraindications: ['Kidney disease', 'Heart disease', 'Stomach ulcers']
  },
  metformin: {
    name: 'Metformin',
    genericName: 'Metformin hydrochloride',
    category: 'diabetes',
    standardDosage: '500-1000mg twice daily',
    riskLevel: 'low',
    commonInteractions: ['Contrast dyes', 'Alcohol'],
    contraindications: ['Kidney disease', 'Liver disease', 'Heart failure']
  },
  lisinopril: {
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    category: 'cardiovascular',
    standardDosage: '10-20mg daily',
    riskLevel: 'medium',
    commonInteractions: ['NSAIDs', 'Potassium supplements', 'Lithium'],
    contraindications: ['Pregnancy', 'Angioedema history', 'Bilateral renal artery stenosis']
  },
  sertraline: {
    name: 'Sertraline',
    genericName: 'Sertraline hydrochloride',
    category: 'mental health',
    standardDosage: '25-50mg daily',
    riskLevel: 'medium',
    commonInteractions: ['MAOIs', 'Warfarin', 'NSAIDs'],
    contraindications: ['MAOI use within 14 days', 'Pimozide use']
  }
};

export const DrugProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [recentAnalyses, setRecentAnalyses] = useState<AnalysisResult[]>([]);

  const findInteractions = (drugs: string[]): DrugInteraction[] => {
    const interactions: DrugInteraction[] = [];
    
    for (let i = 0; i < drugs.length; i++) {
      for (let j = i + 1; j < drugs.length; j++) {
        const drug1 = drugs[i].toLowerCase();
        const drug2 = drugs[j].toLowerCase();
        
        const drugData1 = mockDrugDatabase[drug1];
        const drugData2 = mockDrugDatabase[drug2];
        
        if (drugData1?.commonInteractions.some(interaction => 
          interaction.toLowerCase().includes(drug2) || drug2.includes(interaction.toLowerCase())
        )) {
          interactions.push({
            drugs: [drugs[i], drugs[j]],
            severity: drugData1.riskLevel === 'high' || drugData2?.riskLevel === 'high' ? 'severe' : 'moderate',
            description: `Potential interaction between ${drugs[i]} and ${drugs[j]}`,
            recommendation: 'Monitor closely and consider alternative medications'
          });
        }
      }
    }
    
    return interactions;
  };

  const analyzePrescription = (drugs: string[], patientAge?: number): AnalysisResult => {
    const interactions = findInteractions(drugs);
    const alternatives: string[] = [];
    
    if (interactions.length > 0) {
      alternatives.push('Acetaminophen', 'Topical analgesics', 'Physical therapy');
    }

    const result: AnalysisResult = {
      drugs,
      interactions,
      dosageRecommendations: [],
      alternatives,
      timestamp: new Date()
    };

    setRecentAnalyses(prev => [result, ...prev.slice(0, 9)]);
    return result;
  };

  const extractDrugsFromText = (text: string): string[] => {
    const drugNames = Object.keys(mockDrugDatabase);
    const extractedDrugs: string[] = [];
    
    const normalizedText = text.toLowerCase();
    
    drugNames.forEach(drugName => {
      if (normalizedText.includes(drugName.toLowerCase()) || 
          normalizedText.includes(mockDrugDatabase[drugName].genericName.toLowerCase())) {
        extractedDrugs.push(mockDrugDatabase[drugName].name);
      }
    });
    
    return [...new Set(extractedDrugs)];
  };

  return (
    <DrugContext.Provider value={{ 
      drugDatabase: mockDrugDatabase, 
      recentAnalyses, 
      analyzePrescription, 
      extractDrugsFromText 
    }}>
      {children}
    </DrugContext.Provider>
  );
};

export const useDrugContext = () => {
  const context = useContext(DrugContext);
  if (context === undefined) {
    throw new Error('useDrugContext must be used within a DrugProvider');
  }
  return context;
};