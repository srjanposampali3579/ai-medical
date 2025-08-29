import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle, 
  UserCheck, 
  Database,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { useDrugContext } from '../context/DrugContext';
import { usePatientContext } from '../context/PatientContext';

const Dashboard: React.FC = () => {
  const { recentAnalyses } = useDrugContext();
  const { currentPatient } = usePatientContext();

  const stats = [
    {
      title: 'Total Analyses',
      value: recentAnalyses.length,
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Warnings',
      value: recentAnalyses.filter(a => a.interactions.length > 0).length,
      icon: AlertTriangle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'Safe Prescriptions',
      value: recentAnalyses.filter(a => a.interactions.length === 0).length,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Database Entries',
      value: '2,847',
      icon: Database,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome to MedVerify AI</h1>
        <p className="text-blue-100 text-lg">
          Advanced prescription verification and drug interaction analysis powered by AI
        </p>
        {currentPatient && (
          <div className="mt-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
            <p className="text-sm font-medium">Current Patient</p>
            <p className="text-xl">{currentPatient.name} • Age {currentPatient.age}</p>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Analysis */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Analysis</h2>
          <p className="text-gray-600 mb-6">
            Start analyzing prescriptions for drug interactions and dosage recommendations
          </p>
          <Link
            to="/analyze"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Shield className="h-5 w-5 mr-2" />
            Analyze Prescription
          </Link>
        </div>

        {/* Patient Management */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Management</h2>
          <p className="text-gray-600 mb-6">
            Manage patient profiles and view personalized medication recommendations
          </p>
          <Link
            to="/patient"
            className="inline-flex items-center px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors duration-200"
          >
            <UserCheck className="h-5 w-5 mr-2" />
            Manage Patients
          </Link>
        </div>
      </div>

      {/* Recent Analyses */}
      {recentAnalyses.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Analyses</h2>
            <Link to="/analyze" className="text-blue-600 hover:text-blue-700 font-medium">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentAnalyses.slice(0, 3).map((analysis, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {analysis.interactions.length > 0 ? (
                    <XCircle className="h-5 w-5 text-red-500" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">
                      {analysis.drugs.join(', ')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {analysis.interactions.length > 0 
                        ? `${analysis.interactions.length} interaction(s) found`
                        : 'No interactions detected'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  {new Date(analysis.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;