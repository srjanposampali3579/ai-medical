import React, { useState } from 'react';
import { Search, Database, AlertTriangle, Info } from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';

const DrugDatabase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { drugDatabase } = useDrugContext();

  const categories = ['all', 'pain', 'antibiotic', 'cardiovascular', 'diabetes', 'mental health'];

  const filteredDrugs = Object.values(drugDatabase).filter(drug => {
    const matchesSearch = drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         drug.genericName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || drug.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Database className="h-8 w-8 text-purple-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Drug Database</h1>
            <p className="text-gray-600">Comprehensive medication information and interaction database</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by drug name or generic name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Drug Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrugs.map((drug, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{drug.name}</h3>
                <p className="text-sm text-gray-600">{drug.genericName}</p>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                drug.riskLevel === 'high' ? 'bg-red-100 text-red-800' :
                drug.riskLevel === 'medium' ? 'bg-amber-100 text-amber-800' :
                'bg-green-100 text-green-800'
              }`}>
                {drug.riskLevel} risk
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700">Category</p>
                <p className="text-sm text-gray-600 capitalize">{drug.category}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700">Standard Dosage</p>
                <p className="text-sm text-gray-600">{drug.standardDosage}</p>
              </div>

              {drug.commonInteractions.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 flex items-center">
                    <AlertTriangle className="h-4 w-4 text-amber-500 mr-1" />
                    Known Interactions
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {drug.commonInteractions.slice(0, 3).map((interaction, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded">
                        {interaction}
                      </span>
                    ))}
                    {drug.commonInteractions.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        +{drug.commonInteractions.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {drug.contraindications.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 flex items-center">
                    <Info className="h-4 w-4 text-blue-500 mr-1" />
                    Contraindications
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {drug.contraindications.join(', ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredDrugs.length === 0 && (
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 text-center">
          <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No medications found</h3>
          <p className="text-gray-600">
            Try adjusting your search terms or category filter
          </p>
        </div>
      )}
    </div>
  );
};

export default DrugDatabase;