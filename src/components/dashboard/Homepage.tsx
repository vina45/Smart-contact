import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Car, Bike, Heart, Shield, Clock, Users, Home, TrendingUp } from 'lucide-react';
import { useInsurance } from '../../contexts/InsuranceContext';
import { useAuth } from '../../contexts/AuthContext';
import { LiveClaimsSection } from './LiveClaimsSection';

const iconMap = {
  Car,
  Bike,
  Heart,
  Shield,
  Clock,
  Users,
  Home
};

export const Homepage: React.FC = () => {
  const navigate = useNavigate();
  const { insuranceTypes, liveApplicantCount } = useInsurance();
  const { user } = useAuth();

  const handleGetStarted = (insuranceId: string) => {
    navigate(`/apply/${insuranceId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Let's insure your dreams!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8"
          >
            Welcome back, {user?.name}! Choose from our comprehensive insurance solutions.
          </motion.p>
          
          {/* Live Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center space-x-2 bg-green-50 border border-green-200 rounded-full px-4 py-2 text-green-800"
          >
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-medium">
              {liveApplicantCount} people are currently applying for insurance
            </span>
          </motion.div>
        </motion.div>

        {/* Insurance Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insuranceTypes.map((insurance, index) => {
            const IconComponent = iconMap[insurance.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={insurance.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-50 rounded-xl">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">
                      ₹{insurance.basePrice.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Starting from</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {insurance.name} Insurance
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {insurance.description}
                </p>
                
                {/* Application Counter */}
                <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-xs text-orange-800 font-medium">
                    {insurance.applicantCount} people have applied for {insurance.name} insurance today
                  </p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleGetStarted(insurance.id)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Get Started
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure & Trusted</h3>
            <p className="text-gray-600 text-sm">Your data is protected with bank-grade security</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Processing</h3>
            <p className="text-gray-600 text-sm">Get your policy approved in just 24 hours</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600 text-sm">Round-the-clock customer care assistance</p>
          </div>
        </motion.div>
      </div>

      {/* Live Claims Processing Section */}
      <LiveClaimsSection />
    </div>
  );
};