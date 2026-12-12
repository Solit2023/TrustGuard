export type UserRole = 'consumer' | 'business' | 'moderator' | 'admin';

export type BusinessStatus = 'unverified' | 'pending' | 'verified' | 'flagged' | 'suspended';
export type VerificationTier = 'basic' | 'enhanced' | 'premium';

export type InvestigationStatus = 'pending' | 'completed' | 'failed' | 'partial';
export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'insufficient';
export type SubjectType = 'business' | 'website' | 'seller';

export type VerificationStatus = 
  | 'verified' 
  | 'corroborated' 
  | 'submitted' 
  | 'reported' 
  | 'unverified' 
  | 'unavailable' 
  | 'under_review';

export type ClaimStatus = 'submitted' | 'under_review' | 'approved' | 'rejected' | 'more_info';
export type ReportStatus = 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disputed' | 'resolved' | 'removed';
export type ReviewAction = 'approve' | 'reject' | 'request_info' | 'dispute' | 'resolve' | 'remove';

export type RiskSeverity = 'info' | 'warning' | 'concern' | 'critical';
export type DataSourceType = 'government' | 'commercial' | 'crowdsourced' | 'technical';

export type SubscriptionStatus = 'active' | 'cancelled' | 'past_due' | 'trialing' | 'expired';
export type BillingPeriod = 'monthly' | 'annual';
export type TargetAudience = 'consumer' | 'business';

export type TeamRole = 'owner' | 'admin' | 'member' | 'viewer';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  country_code: string;
  created_at: string;
  updated_at: string;
}

export interface Country {
  code: string;
  name: string;
  currency_code: string;
  phone_prefix: string | null;
  business_id_format: string | null;
  supported: boolean;
  created_at: string;
}

export interface Business {
  id: string;
  name: string;
  trading_name: string | null;
  website: string | null;
  country_code: string;
  registration_number: string | null;
  registration_type: string | null;
  registration_date: string | null;
  address: BusinessAddress | null;
  contact_email: string | null;
  contact_phone: string | null;
  description: string | null;
  logo_url: string | null;
  status: BusinessStatus;
  verification_tier: VerificationTier;
  claimed_by: string | null;
  claimed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BusinessAddress {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code?: string;
  country: string;
}

export interface BusinessClaim {
  id: string;
  business_id: string;
  claimant_id: string;
  status: ClaimStatus;
  evidence_urls: string[];
  contact_email: string;
  contact_phone: string | null;
  authorization_document_url: string | null;
  reviewer_id: string | null;
  review_notes: string | null;
  decided_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Investigation {
  id: string;
  user_id: string | null;
  subject_type: SubjectType;
  subject_identifier: string;
  subject_name: string | null;
  country_code: string | null;
  status: InvestigationStatus;
  result_summary: InvestigationSummary | null;
  confidence_level: ConfidenceLevel | null;
  created_at: string;
  completed_at: string | null;
}

export interface InvestigationSummary {
  identity: VerificationField[];
  registration: VerificationField[];
  contact: VerificationField[];
  website: VerificationField[];
  riskIndicators: RiskIndicatorSummary[];
  lastChecked: string;
  limitations: string[];
}

export interface VerificationField {
  label: string;
  value: string | null;
  status: VerificationStatus;
  source: string | null;
  sourceUrl: string | null;
  checkedAt: string | null;
}

export interface RiskIndicatorSummary {
  type: string;
  severity: RiskSeverity;
  title: string;
  description: string;
}

export interface InvestigationResult {
  id: string;
  investigation_id: string;
  check_type: string;
  source_name: string;
  source_url: string | null;
  status: VerificationStatus;
  data: Record<string, unknown>;
  checked_at: string;
  expires_at: string | null;
}

export interface Evidence {
  id: string;
  investigation_id: string | null;
  uploaded_by: string | null;
  file_path: string;
  file_name: string;
  file_type: string;
  file_size: number;
  description: string | null;
  is_public: boolean;
  created_at: string;
}

export interface Report {
  id: string;
  reporter_id: string | null;
  subject_type: SubjectType;
  subject_name: string;
  subject_website: string | null;
  subject_country: string | null;
  incident_date: string | null;
  description: string;
  evidence_ids: string[];
  status: ReportStatus;
  moderator_id: string | null;
  moderation_notes: string | null;
  decided_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ReportReview {
  id: string;
  report_id: string;
  reviewer_id: string | null;
  action: ReviewAction;
  notes: string | null;
  created_at: string;
}

export interface RiskIndicator {
  id: string;
  investigation_id: string;
  indicator_type: string;
  severity: RiskSeverity;
  title: string;
  description: string;
  evidence_source: string | null;
  evidence_date: string | null;
  verification_status: VerificationStatus | null;
  limitation: string | null;
  created_at: string;
}

export interface DataSource {
  id: string;
  name: string;
  display_name: string;
  source_type: DataSourceType;
  country_code: string | null;
  api_endpoint: string | null;
  is_active: boolean;
  reliability_score: number | null;
  configuration: Record<string, unknown> | null;
  created_at: string;
}

export interface SavedInvestigation {
  id: string;
  user_id: string;
  investigation_id: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string | null;
  reference_id: string | null;
  reference_type: string | null;
  read: boolean;
  created_at: string;
}

export interface SubscriptionPlan {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  target_audience: TargetAudience;
  billing_period: BillingPeriod;
  price_amount: number;
  price_currency: string;
  features: string[];
  limits: SubscriptionLimits;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface SubscriptionLimits {
  monthlySearches: number;
  monthlyWebsiteChecks: number;
  savedInvestigations: number;
  searchHistoryDays: number;
  alerts: number;
  teamMembers: number;
  apiAccess: boolean;
  prioritySupport: boolean;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string | null;
  status: SubscriptionStatus;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  payment_provider: string | null;
  payment_provider_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface TeamMember {
  id: string;
  business_id: string;
  user_id: string;
  role: TeamRole;
  invited_by: string | null;
  invited_at: string;
  accepted_at: string | null;
}

export interface ApiKey {
  id: string;
  business_id: string;
  name: string;
  key_hash: string;
  key_prefix: string;
  permissions: Record<string, unknown> | null;
  last_used_at: string | null;
  expires_at: string | null;
  revoked_at: string | null;
  created_at: string;
}

export interface VerificationResult {
  field: string;
  value: unknown;
  status: VerificationStatus;
  source: string;
  sourceUrl: string | null;
  checkedAt: string;
  confidence: number;
}

export interface InvestigationInput {
  subjectType: SubjectType;
  identifier: string;
  name?: string;
  countryCode?: string;
  website?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta?: {
    timestamp: string;
    requestId: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}