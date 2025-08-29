import React from 'react';
import { Lightbulb, ArrowRight, CheckCircle } from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';

interface AlternativeMedicationsProps {
  problematicDrugs: string[];
}

const AlternativeMedications: React.FC<AlternativeMedicationsProps> = ({ problematicDrugs }) => {
  const { drugDatabase } = useDrugContext();

  const getAlternatives = (drugName: string) => {
    const drug = Object.values(drugDatabase).find(d => 
      d.name.toLowerCase() === drugName.toLowerCase()
    );
    
    if (!drug) return [];

    // Find safer alternatives in the same category
    const alternatives = Object.values(drugDatabase)
      .filter(d => 
        d.category === drug.category && 
        d.name !== drug.name &&
        d.riskLevel === 'low'
      )
      .slice(0, 2);

    return alternatives;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-3 mb-6">
        <Lightbulb className="h-6 w-6 text-amber-600" />
        <h2 className="text-lg font-semibold text-gray-900">Alternative Medications</h2>
      </div>

      <div className="space-y-6">
        {problematicDrugs.map((drugName, index) => {
          const alternatives = getAlternatives(drugName);
          
          return (
            <div key={index} className="p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Replace: {drugName}</h3>
                  <p className="text-sm text-amber-700">Due to potential interactions</p>
                </div>
                <ArrowRight className="h-5 w-5 text-amber-600" />
              </div>

              {alternatives.length > 0 ? (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Suggested Alternatives:</p>
                  {alternatives.map((alt, altIndex) => (
                    <div key={altIndex} className="p-3 bg-white rounded-md border border-amber-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <h4 className="font-medium text-gray-900">{alt.name}</h4>
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                          Lower risk
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alt.genericName}</p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Dosage:</span> {alt.standardDosage}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 bg-white rounded-md border border-amber-200">
                  <p className="text-sm text-gray-600">
                    Consult with healthcare provider for suitable alternatives in this category.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AlternativeMedications;