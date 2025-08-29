import React, { useState } from 'react';
import { User, Calendar, Phone, MapPin, AlertCircle, Edit2, Save } from 'lucide-react';
import { usePatientContext } from '../context/PatientContext';

const PatientProfile: React.FC = () => {
  const { currentPatient, updatePatient, createPatient } = usePatientContext();
  const [isEditing, setIsEditing] = useState(!currentPatient);
  const [formData, setFormData] = useState({
    name: currentPatient?.name || '',
    age: currentPatient?.age || '',
    weight: currentPatient?.weight || '',
    height: currentPatient?.height || '',
    phone: currentPatient?.phone || '',
    address: currentPatient?.address || '',
    allergies: currentPatient?.allergies || [],
    conditions: currentPatient?.conditions || [],
    currentMedications: currentPatient?.currentMedications || []
  });

  const handleSave = () => {
    const patientData = {
      ...formData,
      age: parseInt(formData.age),
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height)
    };

    if (currentPatient) {
      updatePatient(patientData);
    } else {
      createPatient(patientData);
    }
    setIsEditing(false);
  };

  const addItem = (field: 'allergies' | 'conditions' | 'currentMedications', item: string) => {
    if (item.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], item.trim()]
      }));
    }
  };

  const removeItem = (field: 'allergies' | 'conditions' | 'currentMedications', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <User className="h-8 w-8 text-teal-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Patient Profile</h1>
              <p className="text-gray-600">Manage patient information for personalized care</p>
            </div>
          </div>
          {currentPatient && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Patient Form */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  disabled={!isEditing}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                    disabled={!isEditing}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  disabled={!isEditing}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                  disabled={!isEditing}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Medical Information</h2>
            <div className="space-y-6">
              {/* Allergies */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                {isEditing && (
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add allergy"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          addItem('allergies', e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  {formData.allergies.map((allergy, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-red-50 rounded-md">
                      <span className="text-red-800">{allergy}</span>
                      {isEditing && (
                        <button
                          onClick={() => removeItem('allergies', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.allergies.length === 0 && (
                    <p className="text-gray-500 text-sm">No known allergies</p>
                  )}
                </div>
              </div>

              {/* Medical Conditions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Medical Conditions</label>
                {isEditing && (
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add condition"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          addItem('conditions', e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  {formData.conditions.map((condition, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-amber-50 rounded-md">
                      <span className="text-amber-800">{condition}</span>
                      {isEditing && (
                        <button
                          onClick={() => removeItem('conditions', index)}
                          className="text-amber-600 hover:text-amber-800"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.conditions.length === 0 && (
                    <p className="text-gray-500 text-sm">No medical conditions</p>
                  )}
                </div>
              </div>

              {/* Current Medications */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Medications</label>
                {isEditing && (
                  <div className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      placeholder="Add medication"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          addItem('currentMedications', e.currentTarget.value);
                          e.currentTarget.value = '';
                        }
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  {formData.currentMedications.map((medication, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-blue-50 rounded-md">
                      <span className="text-blue-800">{medication}</span>
                      {isEditing && (
                        <button
                          onClick={() => removeItem('currentMedications', index)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  {formData.currentMedications.length === 0 && (
                    <p className="text-gray-500 text-sm">No current medications</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        {isEditing && (
          <div className="lg:col-span-2 flex justify-end">
            <button
              onClick={handleSave}
              className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors duration-200"
            >
              <Save className="h-5 w-5 mr-2" />
              Save Patient Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientProfile;