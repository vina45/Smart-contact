export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export interface InsuranceType {
  id: string;
  name: string;
  icon: string;
  description: string;
  basePrice: number;
  applicantCount: number;
}

export interface InsuranceApplication {
  id: string;
  userId: string;
  insuranceType: string;
  personalDetails: PersonalDetails;
  specificDetails: Record<string, any>;
  transactionDetails: TransactionDetails;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  pincode: string;
  nomineeDetails?: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface TransactionDetails {
  transactionId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  timestamp: string;
  status: 'pending' | 'completed' | 'failed';
  gatewayResponse?: Record<string, any>;
}

export interface BlockchainPolicy {
  customerId: string;
  policyId: string;
  policyType: string;
  amount: number;
  isActive: boolean;
  createdAt: string;
  blockHash: string;
}

export interface ClaimRecord {
  id: string;
  claimNumber: string;
  insuranceType: string;
  encryptedUserData: string; // Encrypted user details
  incidentType: string;
  amount: number;
  status: 'under-review' | 'approved' | 'processing' | 'completed';
  timestamp: string;
  timeAgo: string;
}

export interface PostAccidentApproval {
  id: string;
  userId: string;
  existingPolicyId: string;
  accidentDetails: {
    incidentDate: string;
    incidentType: string;
    description: string;
    policeReport?: string;
    medicalReport?: string;
  };
  requestedAmount: number;
  status: 'pending' | 'approved' | 'rejected';
  approvalDate?: string;
  createdAt: string;
}