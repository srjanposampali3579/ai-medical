import React, { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Plus, 
  X, 
  FileText,
  Brain,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';
import { usePatientContext } from '../context/PatientContext';
import DrugInteractionAlert from '../components/DrugInteractionAlert';
import DosageRecommendation from '../components/DosageRecommendation';
import AlternativeMedications from '../components/AlternativeMedications';
import NLPTextProcessor from '../components/NLPTextProcessor';

const PrescriptionAnalyzer: React.FC = () => {
  const [selectedDrugs, setSelectedDrugs] = useState<string[]>([]);
  const [currentDrug, setCurrentDrug] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { analyzePrescription, drugDatabase } = useDrugContext();
  const { currentPatient } = usePatientContext();

  const addDrug = () => {
    if (currentDrug.trim() && !selectedDrugs.includes(currentDrug.trim())) {
      setSelectedDrugs([...selectedDrugs, currentDrug.trim()]);
      setCurrentDrug('');
    }
  };

  const removeDrug = (drugToRemove: string) => {
    setSelectedDrugs(selectedDrugs.filter(drug => drug !== drugToRemove));
  };

  const handleAnalysis = async () => {
    if (selectedDrugs.length === 0) return;
    
    setIsAnalyzing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = analyzePrescription(selectedDrugs, currentPatient?.age);
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleDrugsExtracted = (extractedDrugs: string[]) => {
    setSelectedDrugs(prev => [...new Set([...prev, ...extractedDrugs])]);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="h-8 w-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Prescription Analyzer</h1>
        </div>
        <p className="text-gray-600">
          Analyze drug interactions, verify dosages, and get alternative medication recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          {/* NLP Text Processor */}
          <NLPTextProcessor onDrugsExtracted={handleDrugsExtracted} />

          {/* Manual Drug Entry */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Manual Drug Entry</h2>
            
            <div className="flex space-x-2 mb-4">
              <input
                type="text"
                value={currentDrug}
                onChange={(e) => setCurrentDrug(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addDrug()}
                placeholder="Enter drug name (e.g., Aspirin, Warfarin)"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={addDrug}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Selected Drugs */}
            {selectedDrugs.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Selected Medications</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDrugs.map((drug, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {drug}
                      <button
                        onClick={() => removeDrug(drug)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Patient Info */}
            {currentPatient && (
              <div className="mb-4 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-600">
                  Analyzing for: <span className="font-medium">{currentPatient.name}</span> (Age: {currentPatient.age})
                </p>
              </div>
            )}

            {/* Analyze Button */}
            <button
              onClick={handleAnalysis}
              disabled={selectedDrugs.length === 0 || isAnalyzing}
              className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isAnalyzing ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Analyzing...
                </div>
              ) : (
                <div className="flex items-center">
                  <Brain className="h-5 w-5 mr-2" />
                  Analyze Prescription
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {analysisResult ? (
            <>
              {/* Analysis Status */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center space-x-3 mb-4">
                  {analysisResult.interactions.length > 0 ? (
                    <XCircle className="h-6 w-6 text-red-500" />
                  ) : (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  )}
                  <h2 className="text-lg font-semibold text-gray-900">Analysis Results</h2>
                </div>
                <p className={`text-sm ${analysisResult.interactions.length > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {analysisResult.interactions.length > 0 
                    ? `${analysisResult.interactions.length} potential interaction(s) detected`
                    : 'No drug interactions found - prescription appears safe'
                  }
                </p>
              </div>

              {/* Drug Interactions */}
              {analysisResult.interactions.length > 0 && (
                <DrugInteractionAlert interactions={analysisResult.interactions} />
              )}

              {/* Dosage Recommendations */}
              <DosageRecommendation 
                drugs={selectedDrugs} 
                patientAge={currentPatient?.age} 
              />

              {/* Alternative Medications */}
              {analysisResult.interactions.length > 0 && (
                <AlternativeMedications 
                  problematicDrugs={analysisResult.interactions.map((i: any) => i.drugs).flat()}
                />
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready for Analysis</h3>
              <p className="text-gray-600">
                Add medications and click "Analyze Prescription" to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrescriptionAnalyzer;