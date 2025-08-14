import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, DollarSign, Shield, FileText, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { useInsurance } from '../../contexts/InsuranceContext';
import { PostAccidentApprovalModal } from './PostAccidentApprovalModal';

export const LiveClaimsSection: React.FC = () => {
  const { liveClaims } = useInsurance();
  const [showApprovalModal, setShowApprovalModal] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'under-review':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-orange-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'under-review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mt-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8 border border-green-100"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <Shield className="h-8 w-8 text-green-600" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Live Claims Processing</h2>
        <p className="text-gray-600 text-lg">See how quickly we approve and process claims for our customers</p>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center mb-6">
        <div></div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowApprovalModal(true)}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          <FileText className="h-4 w-4" />
          <span className="font-medium">Get Post-Accident Approval</span>
        </motion.button>
      </div>

      {/* Claims List */}
      <div className="space-y-4">
        <AnimatePresence>
          {liveClaims.map((claim, index) => (
            <motion.div
              key={claim.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-yellow-50 rounded-full">
                    {getStatusIcon(claim.status)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Claim #{claim.claimNumber}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(claim.status)}`}>
                        {claim.status === 'under-review' ? 'Under Review' : 'Approved'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="font-medium">{claim.insuranceType}</span>
                      <span>•</span>
                      <span>{claim.timeAgo}</span>
                    </div>
                    
                    <p className="text-gray-700 mt-2">{claim.incidentType}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center space-x-1 text-2xl font-bold text-gray-900 mb-1">
                    <DollarSign className="h-6 w-6" />
                    <span>₹{claim.amount.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500">{claim.timeAgo}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-white rounded-xl p-6 text-center border border-gray-100">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">98.5%</h3>
          <p className="text-gray-600 text-sm">Approval Rate</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 text-center border border-gray-100">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">15 min</h3>
          <p className="text-gray-600 text-sm">Avg Processing Time</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 text-center border border-gray-100">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">256-bit</h3>
          <p className="text-gray-600 text-sm">Data Encryption</p>
        </div>
      </motion.div>

      {/* Post-Accident Approval Modal */}
      <PostAccidentApprovalModal
        isOpen={showApprovalModal}
        onClose={() => setShowApprovalModal(false)}
      />
    </motion.div>
  );
};