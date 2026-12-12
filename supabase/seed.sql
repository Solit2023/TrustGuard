-- TrustGuard Database Seed Data
-- Run after migrations: supabase db reset (includes seed) or psql -f supabase/seed.sql

-- =============================================================================
-- Countries
-- =============================================================================
INSERT INTO countries (code, name, currency_code, phone_prefix, business_id_format, supported) VALUES
('KE', 'Kenya', 'KES', '+254', 'KE/BRS/YYYY/NNNNNN', true),
('US', 'United States', 'USD', '+1', NULL, false),
('GB', 'United Kingdom', 'GBP', '+44', NULL, false),
('ZA', 'South Africa', 'ZAR', '+27', NULL, false),
('NG', 'Nigeria', 'NGN', '+234', NULL, false),
('GH', 'Ghana', 'GHS', '+233', NULL, false),
('UG', 'Uganda', 'UGX', '+256', NULL, false),
('TZ', 'Tanzania', 'TZS', '+255', NULL, false),
('RW', 'Rwanda', 'RWF', '+250', NULL, false),
('ET', 'Ethiopia', 'ETB', '+251', NULL, false)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  currency_code = EXCLUDED.currency_code,
  phone_prefix = EXCLUDED.phone_prefix,
  business_id_format = EXCLUDED.business_id_format,
  supported = EXCLUDED.supported;

-- =============================================================================
-- Subscription Plans
-- Prices in minor units (cents)
-- =============================================================================
INSERT INTO subscription_plans (slug, name, description, target_audience, billing_period, price_amount, price_currency, features, limits, is_active, sort_order) VALUES
(
  'consumer-free',
  'Free',
  'For individuals who occasionally investigate businesses',
  'consumer',
  'monthly',
  0,
  'KES',
  '["5 business searches per month", "5 website checks per month", "Basic investigation summaries", "Access to publicly available information", "View 3 saved investigations", "Search history (7 days)"]'::jsonb,
  '{"monthlySearches": 5, "monthlyWebsiteChecks": 5, "savedInvestigations": 3, "searchHistoryDays": 7, "alerts": 0, "teamMembers": 1, "apiAccess": false, "prioritySupport": false}'::jsonb,
  true,
  1
),
(
  'consumer-plus',
  'Consumer Plus',
  'For frequent shoppers and deal-checkers',
  'consumer',
  'monthly',
  29900,
  'KES',
  '["50 business searches per month", "20 website checks per month", "Detailed investigation reports", "Saved investigations (unlimited)", "Full search history", "Email alerts on saved subjects", "Export reports as PDF", "Priority email support"]'::jsonb,
  '{"monthlySearches": 50, "monthlyWebsiteChecks": 20, "savedInvestigations": -1, "searchHistoryDays": 365, "alerts": 10, "teamMembers": 1, "apiAccess": false, "prioritySupport": true}'::jsonb,
  true,
  2
),
(
  'business-verified',
  'Business Verified',
  'Establish credibility and manage your business profile',
  'business',
  'monthly',
  99900,
  'KES',
  '["Claim and verify your business profile", "Submit identity evidence for verification", "Manage public business profile", "Basic reputation monitoring", "Respond to reports on your business", "Verification badge on profile", "Monthly verification status report", "Email support"]'::jsonb,
  '{"monthlySearches": 100, "monthlyWebsiteChecks": 50, "savedInvestigations": -1, "searchHistoryDays": 365, "alerts": 50, "teamMembers": 3, "apiAccess": false, "prioritySupport": false}'::jsonb,
  true,
  3
),
(
  'business-pro',
  'Business Pro',
  'Advanced tools for growing businesses and teams',
  'business',
  'monthly',
  249900,
  'KES',
  '["Everything in Business Verified", "Advanced reputation monitoring & alerts", "Detailed analytics & insights", "Up to 10 team members", "Priority support with SLA", "API access (coming soon)", "Custom verification workflows", "Dedicated account manager"]'::jsonb,
  '{"monthlySearches": 500, "monthlyWebsiteChecks": 200, "savedInvestigations": -1, "searchHistoryDays": 365, "alerts": 200, "teamMembers": 10, "apiAccess": true, "prioritySupport": true}'::jsonb,
  true,
  4
)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  target_audience = EXCLUDED.target_audience,
  billing_period = EXCLUDED.billing_period,
  price_amount = EXCLUDED.price_amount,
  price_currency = EXCLUDED.price_currency,
  features = EXCLUDED.features,
  limits = EXCLUDED.limits,
  is_active = EXCLUDED.is_active,
  sort_order = EXCLUDED.sort_order;

-- =============================================================================
-- Data Sources (Placeholder - configure when APIs are available)
-- =============================================================================
INSERT INTO data_sources (name, display_name, source_type, country_code, api_endpoint, is_active, reliability_score, configuration) VALUES
(
  'kenya_brs',
  'Kenya Business Registration Service',
  'government',
  'KE',
  NULL,
  false,
  95,
  '{"requires_auth": true, "rate_limit": 100}'::jsonb
),
(
  'google_web_risk',
  'Google Web Risk API',
  'commercial',
  NULL,
  'https://webrisk.googleapis.com/v1',
  false,
  90,
  '{"threat_types": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE"]}'::jsonb
),
(
  'urlscan',
  'URLScan.io',
  'commercial',
  NULL,
  'https://urlscan.io/api/v1',
  false,
  85,
  '{"public_scan": true}'::jsonb
),
(
  'dns_lookup',
  'DNS Record Lookup',
  'technical',
  NULL,
  NULL,
  true,
  80,
  '{}'::jsonb
),
(
  'ssl_certificate',
  'SSL Certificate Check',
  'technical',
  NULL,
  NULL,
  true,
  90,
  '{}'::jsonb
),
(
  'whois',
  'WHOIS Domain Records',
  'technical',
  NULL,
  NULL,
  true,
  75,
  '{}'::jsonb
),
(
  'user_reports',
  'Community Reports',
  'crowdsourced',
  NULL,
  NULL,
  true,
  60,
  '{"requires_moderation": true}'::jsonb
),
(
  'business_submissions',
  'Business Submitted Evidence',
  'crowdsourced',
  NULL,
  NULL,
  true,
  70,
  '{"requires_verification": true}'::jsonb
)
ON CONFLICT (name) DO UPDATE SET
  display_name = EXCLUDED.display_name,
  source_type = EXCLUDED.source_type,
  country_code = EXCLUDED.country_code,
  api_endpoint = EXCLUDED.api_endpoint,
  is_active = EXCLUDED.is_active,
  reliability_score = EXCLUDED.reliability_score,
  configuration = EXCLUDED.configuration;

-- =============================================================================
-- Notes:
-- 1. Admin user must be created via Supabase Auth Dashboard or CLI
-- 2. After creating auth user, run this to set admin role:
--    UPDATE profiles SET role = 'admin' WHERE id = 'your-user-uuid';
-- 3. Payment provider webhooks need to be configured in their respective dashboards
-- 4. External API keys should be added to environment variables when ready
-- =============================================================================