import React, { createContext, useContext, useState, useEffect } from 'react';
import { InsuranceType, InsuranceApplication, BlockchainPolicy, ClaimRecord, PostAccidentApproval } from '../types/insurance';

interface InsuranceContextType {
  insuranceTypes: InsuranceType[];
  applications: InsuranceApplication[];
  liveApplicantCount: number;
  liveClaims: ClaimRecord[];
  postAccidentApprovals: PostAccidentApproval[];
  addApplication: (application: InsuranceApplication) => void;
  updateApplication: (id: string, updates: Partial<InsuranceApplication>) => void;
  getApplicationsByType: (type: string) => InsuranceApplication[];
  checkBlockchainPolicy: (customerId: string) => Promise<BlockchainPolicy[]>;
  createBlockchainEntry: (policy: Omit<BlockchainPolicy, 'blockHash' | 'createdAt'>) => Promise<BlockchainPolicy>;
  submitPostAccidentApproval: (approval: Omit<PostAccidentApproval, 'id' | 'createdAt'>) => void;
}

const InsuranceContext = createContext<InsuranceContextType | null>(null);

export const useInsurance = () => {
  const context = useContext(InsuranceContext);
  if (!context) {
    throw new Error('useInsurance must be used within an InsuranceProvider');
  }
  return context;
};

const initialInsuranceTypes: InsuranceType[] = [
  {
    id: 'car',
    name: 'Car',
    icon: 'Car',
    description: 'Comprehensive car insurance coverage',
    basePrice: 15000,
    applicantCount: 0
  },
  {
    id: 'bike',
    name: 'Bike',
    icon: 'Bike',
    description: 'Two-wheeler insurance protection',
    basePrice: 5000,
    applicantCount: 0
  },
  {
    id: 'health',
    name: 'Health',
    icon: 'Heart',
    description: 'Medical and health insurance',
    basePrice: 25000,
    applicantCount: 0
  },
  {
    id: 'personal-accident',
    name: 'Personal Accident',
    icon: 'Shield',
    description: 'Accidental injury coverage',
    basePrice: 8000,
    applicantCount: 0
  },
  {
    id: 'term',
    name: 'Term',
    icon: 'Clock',
    description: 'Term life insurance protection',
    basePrice: 12000,
    applicantCount: 0
  },
  {
    id: 'group',
    name: 'Group',
    icon: 'Users',
    description: 'Group insurance for organizations',
    basePrice: 50000,
    applicantCount: 0
  },
  {
    id: 'rural',
    name: 'Rural',
    icon: 'Home',
    description: 'Rural and agricultural insurance',
    basePrice: 18000,
    applicantCount: 0
  }
];

// Utility function to encrypt user data (simplified for demo)
const encryptUserData = (userData: string): string => {
  return btoa(userData).split('').reverse().join('');
};

const generateMockClaims = (): ClaimRecord[] => {
  const claimTypes = ['Personal Accident', 'Car Insurance', 'Health Insurance', 'Bike Insurance'];
  const incidents = ['Slip and fall incident', 'Vehicle collision', 'Medical emergency', 'Road accident'];
  const names = ['Lisa K.', 'John D.', 'Sarah M.', 'Mike R.', 'Emma T.'];
  
  return Array.from({ length: 5 }, (_, index) => {
    const claimType = claimTypes[Math.floor(Math.random() * claimTypes.length)];
    const name = names[Math.floor(Math.random() * names.length)];
    const amount = Math.floor(Math.random() * 50000) + 10000;
    const minutesAgo = Math.floor(Math.random() * 60) + 1;
    
    return {
      id: `CLM${String(index + 1).padStart(3, '0')}`,
      claimNumber: `CLM${String(Math.floor(Math.random() * 9000) + 1000)}`,
      insuranceType: claimType,
      encryptedUserData: encryptUserData(`${name}-${Date.now()}`),
      incidentType: incidents[Math.floor(Math.random() * incidents.length)],
      amount,
      status: Math.random() > 0.3 ? 'approved' : 'under-review',
      timestamp: new Date(Date.now() - minutesAgo * 60000).toISOString(),
      timeAgo: `${minutesAgo} minutes ago`
    };
  });
};

export const InsuranceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [insuranceTypes, setInsuranceTypes] = useState<InsuranceType[]>(initialInsuranceTypes);
  const [applications, setApplications] = useState<InsuranceApplication[]>([]);
  const [liveApplicantCount, setLiveApplicantCount] = useState(0);
  const [liveClaims, setLiveClaims] = useState<ClaimRecord[]>(generateMockClaims());
  const [postAccidentApprovals, setPostAccidentApprovals] = useState<PostAccidentApproval[]>([]);

  // Simulate live counter updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveApplicantCount(prev => prev + Math.floor(Math.random() * 3));
      
      // Update individual insurance type counters
      setInsuranceTypes(types => 
        types.map(type => ({
          ...type,
          applicantCount: type.applicantCount + (Math.random() > 0.7 ? 1 : 0)
        }))
      );
      
      // Update live claims occasionally
      if (Math.random() > 0.8) {
        setLiveClaims(prev => {
          const newClaims = [...prev];
          if (newClaims.length > 0) {
            const randomIndex = Math.floor(Math.random() * newClaims.length);
            if (newClaims[randomIndex].status === 'under-review') {
              newClaims[randomIndex] = {
                ...newClaims[randomIndex],
                status: 'approved',
                timeAgo: 'Just now'
              };
            }
          }
          return newClaims;
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const addApplication = (application: InsuranceApplication) => {
    setApplications(prev => [...prev, application]);
    
    // Update the specific insurance type counter
    setInsuranceTypes(types =>
      types.map(type =>
        type.id === application.insuranceType
          ? { ...type, applicantCount: type.applicantCount + 1 }
          : type
      )
    );
  };

  const updateApplication = (id: string, updates: Partial<InsuranceApplication>) => {
    setApplications(prev =>
      prev.map(app => app.id === id ? { ...app, ...updates } : app)
    );
  };

  const getApplicationsByType = (type: string) => {
    return applications.filter(app => app.insuranceType === type);
  };

  // Simulate blockchain operations
  const checkBlockchainPolicy = async (customerId: string): Promise<BlockchainPolicy[]> => {
    // Simulate blockchain query delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Return mock policies for demo
    return [
      {
        customerId,
        policyId: `POL-${Math.random().toString(36).substr(2, 8)}`,
        policyType: 'health',
        amount: 25000,
        isActive: true,
        createdAt: new Date().toISOString(),
        blockHash: `0x${Math.random().toString(16).substr(2, 64)}`
      }
    ];
  };

  const createBlockchainEntry = async (policy: Omit<BlockchainPolicy, 'blockHash' | 'createdAt'>): Promise<BlockchainPolicy> => {
    // Simulate blockchain transaction delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    return {
      ...policy,
      createdAt: new Date().toISOString(),
      blockHash: `0x${Math.random().toString(16).substr(2, 64)}`
    };
  };

  const submitPostAccidentApproval = (approval: Omit<PostAccidentApproval, 'id' | 'createdAt'>) => {
    const newApproval: PostAccidentApproval = {
      ...approval,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setPostAccidentApprovals(prev => [...prev, newApproval]);
  };

  return (
    <InsuranceContext.Provider value={{
      insuranceTypes,
      applications,
      liveApplicantCount,
      liveClaims,
      postAccidentApprovals,
      addApplication,
      updateApplication,
      getApplicationsByType,
      checkBlockchainPolicy,
      createBlockchainEntry,
      submitPostAccidentApproval
    }}>
      {children}
    </InsuranceContext.Provider>
  );
};