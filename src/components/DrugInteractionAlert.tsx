import React from 'react';
import { AlertTriangle, XCircle, AlertCircle } from 'lucide-react';
import { DrugInteraction } from '../context/DrugContext';

interface DrugInteractionAlertProps {
  interactions: DrugInteraction[];
}

const DrugInteractionAlert: React.FC<DrugInteractionAlertProps> = ({ interactions }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'moderate':
        return 'bg-amber-50 border-amber-200 text-amber-800';
      case 'mild':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'severe':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'moderate':
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case 'mild':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center space-x-3 mb-6">
        <AlertTriangle className="h-6 w-6 text-red-500" />
        <h2 className="text-lg font-semibold text-gray-900">Drug Interaction Alerts</h2>
      </div>

      <div className="space-y-4">
        {interactions.map((interaction, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-2 ${getSeverityColor(interaction.severity)}`}
          >
            <div className="flex items-start space-x-3">
              {getSeverityIcon(interaction.severity)}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-semibold text-gray-900">
                    {interaction.drugs.join(' + ')} Interaction
                  </h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full uppercase ${
                    interaction.severity === 'severe' ? 'bg-red-100 text-red-800' :
                    interaction.severity === 'moderate' ? 'bg-amber-100 text-amber-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {interaction.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-3">{interaction.description}</p>
                <div className="bg-white/50 p-3 rounded-md">
                  <p className="text-sm font-medium text-gray-900 mb-1">Recommendation:</p>
                  <p className="text-sm text-gray-700">{interaction.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DrugInteractionAlert;