import React from 'react';
import { Calculator, User, Clock } from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';

interface DosageRecommendationProps {
  drugs: string[];
  patientAge?: number;
}

const DosageRecommendation: React.FC<DosageRecommendationProps> = ({ drugs, patientAge }) => {
  const { drugDatabase } = useDrugContext();

  const getDosageRecommendation = (drugName: string, age?: number) => {
    const drug = Object.values(drugDatabase).find(d => 
      d.name.toLowerCase() === drugName.toLowerCase()
    );
    
    if (!drug) return null;

    let dosage = drug.standardDosage;
    let ageAdjustment = '';

    if (age) {
      if (age < 18) {
        ageAdjustment = 'Pediatric dosing required - reduce by 50%';
        if (drug.ageRestrictions?.minAge && age < drug.ageRestrictions.minAge) {
          ageAdjustment = 'NOT RECOMMENDED for this age group';
        }
      } else if (age > 65) {
        ageAdjustment = 'Geriatric dosing - start with lowest effective dose';
      }
    }

    return { drug, dosage, ageAdjustment };
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-3 mb-6">
        <Calculator className="h-6 w-6 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-900">Dosage Recommendations</h2>
      </div>

      <div className="space-y-4">
        {drugs.map((drugName, index) => {
          const recommendation = getDosageRecommendation(drugName, patientAge);
          
          if (!recommendation) {
            return (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-900 mb-2">{drugName}</h3>
                <p className="text-sm text-gray-600">No dosage information available</p>
              </div>
            );
          }

          const { drug, dosage, ageAdjustment } = recommendation;

          return (
            <div key={index} className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{drug.name}</h3>
                <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                  {drug.category}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Standard Dosage</p>
                    <p className="text-sm text-gray-900">{dosage}</p>
                  </div>
                </div>

                {patientAge && ageAdjustment && (
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Age-Specific Adjustment</p>
                      <p className={`text-sm ${
                        ageAdjustment.includes('NOT RECOMMENDED') ? 'text-red-600 font-semibold' : 'text-blue-600'
                      }`}>
                        {ageAdjustment}
                      </p>
                    </div>
                  </div>
                )}

                {drug.contraindications.length > 0 && (
                  <div className="mt-3 p-3 bg-white rounded-md border border-green-200">
                    <p className="text-xs font-medium text-gray-700 mb-1">Contraindications:</p>
                    <p className="text-xs text-gray-600">{drug.contraindications.join(', ')}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DosageRecommendation;