-- Migration 001: Initial Schema
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'consumer' CHECK (role IN ('consumer', 'business', 'moderator', 'admin')),
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  country_code TEXT DEFAULT 'KE',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Countries reference table
CREATE TABLE countries (
  code CHAR(2) PRIMARY KEY,
  name TEXT NOT NULL,
  currency_code CHAR(3) NOT NULL,
  phone_prefix TEXT,
  business_id_format TEXT,
  supported BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Businesses
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  trading_name TEXT,
  website TEXT,
  country_code CHAR(2) REFERENCES countries(code),
  registration_number TEXT,
  registration_type TEXT,
  registration_date DATE,
  address JSONB,
  contact_email TEXT,
  contact_phone TEXT,
  description TEXT,
  logo_url TEXT,
  status TEXT DEFAULT 'unverified' CHECK (status IN ('unverified', 'pending', 'verified', 'flagged', 'suspended')),
  verification_tier TEXT DEFAULT 'basic' CHECK (verification_tier IN ('basic', 'enhanced', 'premium')),
  claimed_by UUID REFERENCES profiles(id),
  claimed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Business Claims
CREATE TABLE business_claims (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  claimant_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'approved', 'rejected', 'more_info')),
  evidence_urls TEXT[],
  contact_email TEXT,
  contact_phone TEXT,
  authorization_document_url TEXT,
  reviewer_id UUID REFERENCES profiles(id),
  review_notes TEXT,
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Investigations
CREATE TABLE investigations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  subject_type TEXT NOT NULL CHECK (subject_type IN ('business', 'website', 'seller')),
  subject_identifier TEXT NOT NULL,
  subject_name TEXT,
  country_code CHAR(2) REFERENCES countries(code),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'partial')),
  result_summary JSONB,
  confidence_level TEXT CHECK (confidence_level IN ('high', 'medium', 'low', 'insufficient')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Investigation Results (detailed findings)
CREATE TABLE investigation_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  investigation_id UUID REFERENCES investigations(id) ON DELETE CASCADE,
  check_type TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT,
  status TEXT NOT NULL CHECK (status IN ('verified', 'corroborated', 'submitted', 'reported', 'unverified', 'unavailable', 'under_review')),
  data JSONB,
  checked_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Evidence/Files
CREATE TABLE evidence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  investigation_id UUID REFERENCES investigations(id) ON DELETE CASCADE,
  uploaded_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  description TEXT,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reports (user submissions)
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  subject_type TEXT NOT NULL CHECK (subject_type IN ('business', 'website', 'seller')),
  subject_name TEXT NOT NULL,
  subject_website TEXT,
  subject_country CHAR(2) REFERENCES countries(code),
  incident_date DATE,
  description TEXT NOT NULL,
  evidence_ids UUID[],
  status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'approved', 'rejected', 'disputed', 'resolved', 'removed')),
  moderator_id UUID REFERENCES profiles(id),
  moderation_notes TEXT,
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Report Reviews (moderation actions)
CREATE TABLE report_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  report_id UUID REFERENCES reports(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL CHECK (action IN ('approve', 'reject', 'request_info', 'dispute', 'resolve', 'remove')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Risk Indicators
CREATE TABLE risk_indicators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  investigation_id UUID REFERENCES investigations(id) ON DELETE CASCADE,
  indicator_type TEXT NOT NULL,
  severity TEXT CHECK (severity IN ('info', 'warning', 'concern', 'critical')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  evidence_source TEXT,
  evidence_date DATE,
  verification_status TEXT CHECK (verification_status IN ('verified', 'corroborated', 'reported', 'unverified')),
  limitation TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Data Sources (configurable)
CREATE TABLE data_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('government', 'commercial', 'crowdsourced', 'technical')),
  country_code CHAR(2) REFERENCES countries(code),
  api_endpoint TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  reliability_score INTEGER CHECK (reliability_score BETWEEN 1 AND 100),
  configuration JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved Investigations
CREATE TABLE saved_investigations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  investigation_id UUID REFERENCES investigations(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, investigation_id)
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  reference_id UUID,
  reference_type TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscription Plans
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  target_audience TEXT CHECK (target_audience IN ('consumer', 'business')),
  billing_period TEXT CHECK (billing_period IN ('monthly', 'annual')),
  price_amount INTEGER NOT NULL,
  price_currency CHAR(3) DEFAULT 'KES',
  features JSONB NOT NULL,
  limits JSONB NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES subscription_plans(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'past_due', 'trialing', 'expired')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  payment_provider TEXT,
  payment_provider_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Team Members (for business accounts)
CREATE TABLE team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member', 'viewer')),
  invited_by UUID REFERENCES profiles(id),
  invited_at TIMESTAMPTZ DEFAULT NOW(),
  accepted_at TIMESTAMPTZ,
  UNIQUE(business_id, user_id)
);

-- API Keys (future)
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  key_hash TEXT NOT NULL,
  key_prefix TEXT NOT NULL,
  permissions JSONB,
  last_used_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_businesses_country ON businesses(country_code);
CREATE INDEX idx_businesses_status ON businesses(status);
CREATE INDEX idx_businesses_claimed_by ON businesses(claimed_by);
CREATE INDEX idx_businesses_name_trading ON businesses(name, trading_name);
CREATE INDEX idx_investigations_user ON investigations(user_id);
CREATE INDEX idx_investigations_subject ON investigations(subject_type, subject_identifier);
CREATE INDEX idx_investigations_status ON investigations(status);
CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_reports_subject ON reports(subject_type, subject_name);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, read) WHERE read = FALSE;
CREATE INDEX idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_business_claims_status ON business_claims(status);
CREATE INDEX idx_investigation_results_investigation ON investigation_results(investigation_id);