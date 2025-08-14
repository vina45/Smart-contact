import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, CreditCard, Calendar, Hash, DollarSign, Shield, Download, Share2 } from 'lucide-react';
import { useInsurance } from '../../contexts/InsuranceContext';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const TransactionPage: React.FC = () => {
  const navigate = useNavigate();
  const { applicationId } = useParams<{ applicationId: string }>();
  const { applications, updateApplication, checkBlockchainPolicy, createBlockchainEntry } = useInsurance();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [blockchainStatus, setBlockchainStatus] = useState<'checking' | 'creating' | 'completed'>('checking');

  const application = applications.find(app => app.id === applicationId);

  useEffect(() => {
    if (!application || !user) return;

    const processBlockchain = async () => {
      try {
        // Check existing policies
        setBlockchainStatus('checking');
        const existingPolicies = await checkBlockchainPolicy(user.id);
        
        // Create new blockchain entry
        setBlockchainStatus('creating');
        await createBlockchainEntry({
          customerId: user.id,
          policyId: `POL-${application.id}`,
          policyType: application.insuranceType,
          amount: application.transactionDetails.amount,
          isActive: true
        });

        setBlockchainStatus('completed');
        
        // Update application status
        updateApplication(application.id, {
          status: 'approved',
          transactionDetails: {
            ...application.transactionDetails,
            status: 'completed'
          }
        });
      } catch (error) {
        console.error('Blockchain processing failed:', error);
      }
    };

    if (application.status === 'draft') {
      processBlockchain();
    }
  }, [application, user]);

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Application Not Found</h2>
          <button onClick={() => navigate('/')} className="mt-4 text-blue-600 hover:text-blue-800">
            Go back to homepage
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadPolicy = () => {
    // Simulate PDF download
    const element = document.createElement('a');
    element.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Policy Document - ' + application.id);
    element.download = `policy-${application.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getStatusIcon = () => {
    if (blockchainStatus === 'completed' && application.status === 'approved') {
      return <CheckCircle className="h-16 w-16 text-green-600" />;
    }
    return <LoadingSpinner size="lg" color="text-blue-600" />;
  };

  const getStatusMessage = () => {
    switch (blockchainStatus) {
      case 'checking':
        return 'Verifying existing policies on blockchain...';
      case 'creating':
        return 'Creating secure policy record on blockchain...';
      case 'completed':
        return 'Policy successfully created and secured on blockchain!';
      default:
        return 'Processing...';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </button>
        </motion.div>

        <div className="space-y-8">
          {/* Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center"
          >
            <div className="mb-6">
              {getStatusIcon()}
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {blockchainStatus === 'completed' ? 'Policy Created Successfully!' : 'Processing Your Application'}
            </h1>
            
            <p className="text-gray-600 mb-6">
              {getStatusMessage()}
            </p>

            {blockchainStatus === 'completed' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center space-x-4"
              >
                <button
                  onClick={handleDownloadPolicy}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Policy
                </button>
                <button className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </button>
              </motion.div>
            )}
          </motion.div>

          {/* Transaction Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
          >
            <div className="flex items-center space-x-2 mb-6">
              <CreditCard className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Transaction Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Hash className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Transaction ID</p>
                    <p className="text-sm text-gray-600">{application.transactionDetails.transactionId}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Amount</p>
                    <p className="text-sm text-gray-600">
                      ₹{application.transactionDetails.amount.toLocaleString()} {application.transactionDetails.currency}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Date & Time</p>
                    <p className="text-sm text-gray-600">
                      {new Date(application.transactionDetails.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <CreditCard className="h-5 w-5 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Payment Method</p>
                    <p className="text-sm text-gray-600 capitalize">{application.transactionDetails.paymentMethod}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Status</p>
                    <p className="text-sm text-green-600 capitalize font-medium">
                      {application.transactionDetails.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Insurance Type</p>
                    <p className="text-sm text-blue-600 capitalize font-medium">
                      {application.insuranceType} Insurance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Policy Holder Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Policy Holder Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-gray-500">Full Name</p>
                <p className="text-lg text-gray-900">{application.personalDetails.fullName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-lg text-gray-900">{application.personalDetails.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="text-lg text-gray-900">{application.personalDetails.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Date of Birth</p>
                <p className="text-lg text-gray-900">
                  {new Date(application.personalDetails.dateOfBirth).toLocaleDateString()}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-gray-500">Address</p>
                <p className="text-lg text-gray-900">
                  {application.personalDetails.address}, {application.personalDetails.city} - {application.personalDetails.pincode}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Blockchain Security */}
          {blockchainStatus === 'completed' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg border border-green-200 p-8"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-6 w-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-900">Blockchain Security</h2>
              </div>
              
              <p className="text-gray-700 mb-4">
                Your policy has been securely recorded on our blockchain network, ensuring immutable 
                and transparent record-keeping. This provides you with:
              </p>
              
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Tamper-proof policy records</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Transparent claim processing</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Instant policy verification</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Enhanced data security</span>
                </li>
              </ul>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};