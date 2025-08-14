import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  insuranceType: string;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, insuranceType }) => {
  const getTermsContent = (type: string) => {
    const commonTerms = [
      'This insurance policy is subject to the terms and conditions set forth herein.',
      'The insured must provide accurate and complete information during the application process.',
      'Premiums must be paid on time to maintain coverage.',
      'Claims must be reported within 30 days of the incident.',
      'The insurance company reserves the right to investigate claims.',
      'Coverage begins from the policy effective date as specified in the policy document.',
      'Any fraudulent claims will result in policy cancellation.',
      'The insured has a 15-day free-look period to review the policy.',
      'All disputes will be subject to applicable jurisdiction laws.',
      'Policy terms may be amended with prior notice to the insured.'
    ];

    const specificTerms = {
      'Car': [
        'Vehicle must be registered and roadworthy.',
        'Driver must possess a valid driving license.',
        'Coverage includes third-party liability as mandated by law.',
        'Modifications to the vehicle must be declared.',
        'Zero depreciation add-on available for new vehicles.'
      ],
      'Bike': [
        'Two-wheeler must be registered with RTO.',
        'Rider must have appropriate license for vehicle category.',
        'Helmet usage is mandatory for coverage.',
        'Third-party coverage is compulsory.',
        'Personal accident cover for rider included.'
      ],
      'Health': [
        'Pre-existing conditions have waiting periods.',
        'Annual health check-ups may be mandatory.',
        'Emergency treatments covered from day one.',
        'Cashless treatment available at network hospitals.',
        'Maternity benefits available after specified waiting period.'
      ],
      'Personal Accident': [
        'Coverage applies 24/7 worldwide.',
        'Benefits paid for accidental death and disability.',
        'Medical expenses covered up to policy limits.',
        'Adventure sports may require additional premium.',
        'Pre-existing medical conditions excluded.'
      ],
      'Term': [
        'Life coverage for specified term period.',
        'Premiums remain level throughout the term.',
        'No maturity benefits - pure protection plan.',
        'Suicide exclusion applies for first two years.',
        'Medical examination may be required.'
      ],
      'Group': [
        'Minimum group size requirements apply.',
        'Coverage for all eligible employees.',
        'Premium based on group demographics.',
        'Annual renewal required.',
        'Master policy holder responsible for premium payment.'
      ],
      'Rural': [
        'Covers agricultural assets and livestock.',
        'Weather-related crop damage covered.',
        'Seasonal premium payment options available.',
        'Government subsidies may apply.',
        'Local surveyor assessment for claims.'
      ]
    };

    return {
      common: commonTerms,
      specific: specificTerms[type as keyof typeof specificTerms] || []
    };
  };

  const terms = getTermsContent(insuranceType);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-blue-600" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Terms and Conditions - {insuranceType} Insurance
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-600 mb-6">
                  Please read these terms and conditions carefully before applying for {insuranceType} insurance. 
                  By accepting these terms, you agree to be bound by the following conditions:
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">General Terms</h3>
                    <ul className="space-y-2">
                      {terms.common.map((term, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                          <span className="text-gray-700">{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {terms.specific.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {insuranceType} Insurance Specific Terms
                      </h3>
                      <ul className="space-y-2">
                        {terms.specific.map((term, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="flex-shrink-0 w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                            <span className="text-gray-700">{term}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">Important Notice</h4>
                    <p className="text-yellow-700 text-sm">
                      This is a simplified version of the terms and conditions for demonstration purposes. 
                      The actual policy document will contain detailed terms, conditions, and exclusions. 
                      Please consult with our insurance advisor for complete policy details.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                I Understand
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};