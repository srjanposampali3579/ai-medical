import React, { useState } from 'react';
import { Brain, FileText, Zap } from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';

interface NLPTextProcessorProps {
  onDrugsExtracted: (drugs: string[]) => void;
}

const NLPTextProcessor: React.FC<NLPTextProcessorProps> = ({ onDrugsExtracted }) => {
  const [prescriptionText, setPrescriptionText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const { extractDrugsFromText } = useDrugContext();

  const processPrescriptionText = async () => {
    if (!prescriptionText.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate NLP processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const extractedDrugs = extractDrugsFromText(prescriptionText);
    
    // Mock NLP extraction of additional data
    const mockExtractedData = {
      drugs: extractedDrugs,
      dosages: extractedDrugs.map(drug => ({
        name: drug,
        dosage: '1 tablet daily', // Mock extraction
        frequency: 'Once daily',
        duration: '30 days'
      })),
      instructions: 'Take with food. Do not exceed recommended dose.',
      prescriber: 'Dr. Smith',
      date: new Date().toLocaleDateString()
    };

    setExtractedData(mockExtractedData);
    onDrugsExtracted(extractedDrugs);
    setIsProcessing(false);
  };

  const sampleTexts = [
    "Patient prescribed Aspirin 325mg daily and Warfarin 5mg daily for cardiovascular protection.",
    "Rx: Ibuprofen 400mg q6h PRN pain, Metformin 500mg BID with meals for diabetes management.",
    "Lisinopril 10mg daily for hypertension, Sertraline 50mg daily for depression treatment."
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-3 mb-4">
        <Brain className="h-6 w-6 text-indigo-600" />
        <h2 className="text-lg font-semibold text-gray-900">NLP Text Processor</h2>
      </div>
      <p className="text-gray-600 mb-4">
        Extract drug information from unstructured medical text using AI
      </p>

      {/* Sample Texts */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Try these examples:</p>
        <div className="grid grid-cols-1 gap-2">
          {sampleTexts.map((sample, index) => (
            <button
              key={index}
              onClick={() => setPrescriptionText(sample)}
              className="text-left p-2 text-xs bg-gray-50 hover:bg-gray-100 rounded-md transition-colors duration-200 border border-gray-200"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Text Input */}
      <textarea
        value={prescriptionText}
        onChange={(e) => setPrescriptionText(e.target.value)}
        placeholder="Enter prescription text, medical notes, or medication list..."
        rows={4}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4"
      />

      <button
        onClick={processPrescriptionText}
        disabled={!prescriptionText.trim() || isProcessing}
        className="w-full flex items-center justify-center px-4 py-3 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isProcessing ? (
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
            Processing with AI...
          </div>
        ) : (
          <div className="flex items-center">
            <Zap className="h-5 w-5 mr-2" />
            Extract Drug Information
          </div>
        )}
      </button>

      {/* Extracted Data Display */}
      {extractedData && (
        <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center space-x-2 mb-3">
            <FileText className="h-5 w-5 text-indigo-600" />
            <h3 className="font-medium text-indigo-900">Extracted Information</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700">Medications Found:</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {extractedData.drugs.map((drug: string, index: number) => (
                  <span key={index} className="text-xs px-2 py-1 bg-indigo-100 text-indigo-800 rounded">
                    {drug}
                  </span>
                ))}
              </div>
            </div>

            {extractedData.dosages.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Dosage Information:</p>
                <div className="space-y-2">
                  {extractedData.dosages.map((item: any, index: number) => (
                    <div key={index} className="text-sm p-2 bg-white rounded border border-indigo-200">
                      <span className="font-medium">{item.name}:</span> {item.dosage} - {item.frequency}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NLPTextProcessor;