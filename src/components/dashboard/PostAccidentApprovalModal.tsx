import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { X, FileText, Calendar, AlertTriangle, Upload, CheckCircle } from 'lucide-react';
import { useInsurance } from '../../contexts/InsuranceContext';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSpinner } from '../common/LoadingSpinner';

interface PostAccidentApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const schema = yup.object({
  existingPolicyId: yup.string().required('Policy ID is required'),
  incidentDate: yup.string().required('Incident date is required'),
  incidentType: yup.string().required('Incident type is required'),
  description: yup.string().required('Description is required').min(20, 'Please provide more details'),
  requestedAmount: yup.number().required('Requested amount is required').min(1000, 'Minimum amount is ₹1,000'),
  policeReport: yup.string(),
  medicalReport: yup.string()
});

export const PostAccidentApprovalModal: React.FC<PostAccidentApprovalModalProps> = ({ isOpen, onClose }) => {
  const { submitPostAccidentApproval } = useInsurance();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: any) => {
    if (!user) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    submitPostAccidentApproval({
      userId: user.id,
      existingPolicyId: data.existingPolicyId,
      accidentDetails: {
        incidentDate: data.incidentDate,
        incidentType: data.incidentType,
        description: data.description,
        policeReport: data.policeReport,
        medicalReport: data.medicalReport
      },
      requestedAmount: data.requestedAmount,
      status: 'pending'
    });

    setIsSubmitting(false);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      reset();
      onClose();
    }, 3000);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setSubmitted(false);
      reset();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Post-Accident Policy Approval
                </h2>
              </div>
              <button
                onClick={handleClose}
                disabled={isSubmitting}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[70vh]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Request Submitted Successfully!</h3>
                  <p className="text-gray-600">
                    Your post-accident approval request has been submitted. We'll review it within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-800">Important Information</h4>
                        <p className="text-yellow-700 text-sm mt-1">
                          This form is for existing policyholders who need additional coverage approval after an accident. 
                          All information will be encrypted and securely stored on our blockchain network.
                        </p>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Policy Information */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Existing Policy ID *
                      </label>
                      <input
                        type="text"
                        {...register('existingPolicyId')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Enter your policy ID (e.g., POL-ABC123)"
                      />
                      {errors.existingPolicyId && (
                        <p className="mt-1 text-sm text-red-600">{errors.existingPolicyId.message}</p>
                      )}
                    </div>

                    {/* Incident Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Incident Date *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="date"
                            {...register('incidentDate')}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          />
                        </div>
                        {errors.incidentDate && (
                          <p className="mt-1 text-sm text-red-600">{errors.incidentDate.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Incident Type *
                        </label>
                        <select
                          {...register('incidentType')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        >
                          <option value="">Select incident type</option>
                          <option value="vehicle-accident">Vehicle Accident</option>
                          <option value="personal-injury">Personal Injury</option>
                          <option value="medical-emergency">Medical Emergency</option>
                          <option value="property-damage">Property Damage</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.incidentType && (
                          <p className="mt-1 text-sm text-red-600">{errors.incidentType.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Incident Description *
                      </label>
                      <textarea
                        {...register('description')}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                        placeholder="Please provide detailed description of the incident..."
                      />
                      {errors.description && (
                        <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Requested Approval Amount *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                        <input
                          type="number"
                          {...register('requestedAmount')}
                          className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Enter amount"
                        />
                      </div>
                      {errors.requestedAmount && (
                        <p className="mt-1 text-sm text-red-600">{errors.requestedAmount.message}</p>
                      )}
                    </div>

                    {/* Document Upload */}
                    <div className="space-y-4">
                      <h4 className="font-medium text-gray-900">Supporting Documents (Optional)</h4>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Police Report Number
                        </label>
                        <input
                          type="text"
                          {...register('policeReport')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Enter police report number (if applicable)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Medical Report Number
                        </label>
                        <input
                          type="text"
                          {...register('medicalReport')}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Enter medical report number (if applicable)"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <LoadingSpinner size="sm" color="text-white" />
                            <span className="ml-2">Submitting...</span>
                          </>
                        ) : (
                          <>
                            <FileText className="h-4 w-4 mr-2" />
                            Submit Request
                          </>
                        )}
                      </motion.button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};