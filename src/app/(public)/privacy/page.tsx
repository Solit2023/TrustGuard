import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'TrustGuard Privacy Policy - How we collect, use, and protect your personal information.',
};

const lastUpdated = 'December 11, 2026';
const effectiveDate = 'December 11, 2026';

export default function PrivacyPolicyPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            How TrustGuard collects, uses, and protects your information
          </p>
          <p className="mt-4 text-sm text-violet-200">
            Last updated: {lastUpdated} • Effective: {effectiveDate}
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Introduction */}
          <section aria-labelledby="intro-heading">
            <h2 id="intro-heading" className="text-2xl font-bold text-navy-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              {brandConfig.legal.companyName} ("{brandConfig.name}", "we", "us", or "our") operates a business verification 
              and trust intelligence platform. This Privacy Policy explains how we collect, use, disclose, and safeguard 
              your information when you use our website, mobile applications, and services (collectively, the "Service").
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              We are committed to protecting your privacy. This policy complies with Kenya's Data Protection Act, 2019 
              and other applicable data protection laws. By using the Service, you agree to the collection and use of 
              information in accordance with this policy.
            </p>
          </section>

          {/* Information We Collect */}
          <section aria-labelledby="collect-heading">
            <h2 id="collect-heading" className="text-2xl font-bold text-navy-900 mb-4">2. Information We Collect</h2>
            
            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.1 Information You Provide Directly</h3>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Account Information:</strong> Name, email address, phone number, password (hashed), country, role (consumer/business)</li>
              <li><strong>Business Profile Information:</strong> Business name, registration number, address, contact details, website, description, logos, submitted verification documents</li>
              <li><strong>Investigation Requests:</strong> Search queries, subject identifiers, investigation parameters</li>
              <li><strong>Reports & Evidence:</strong> Report descriptions, incident details, uploaded files (images, PDFs, documents), contact information for follow-up</li>
              <li><strong>Communications:</strong> Messages you send to support, responses to reports, appeals, and other correspondence</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.2 Information Collected Automatically</h3>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Usage Data:</strong> Pages visited, searches performed, investigations viewed, time spent, feature interactions</li>
              <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers, referrer URL</li>
              <li><strong>Cookies & Tracking:</strong> See our Cookie Policy for details on cookies and similar technologies</li>
              <li><strong>Log Data:</strong> Server logs including timestamps, request/response data, error information</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.3 Information from Third Parties</h3>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Business Registries:</strong> Publicly available registration data from official government sources</li>
              <li><strong>Security APIs:</strong> Website safety data from providers like Google Web Risk, URLScan.io</li>
              <li><strong>Domain Records:</strong> Public WHOIS, DNS, and SSL certificate information</li>
              <li><strong>Authentication Providers:</strong> Profile data from OAuth providers (Google, Microsoft) if you choose social login</li>
            </ul>
          </section>

          {/* How We Use Information */}
          <section aria-labelledby="use-heading">
            <h2 id="use-heading" className="text-2xl font-bold text-navy-900 mb-4">3. How We Use Your Information</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Provide, maintain, and improve the Service</li>
              <li>Process investigation requests and generate reports</li>
              <li>Manage user accounts and authentication</li>
              <li>Moderate reports, business claims, and appeals</li>
              <li>Send service-related communications (account updates, security alerts, investigation notifications)</li>
              <li>Send marketing communications (with your consent, opt-out available)</li>
              <li>Detect, prevent, and address fraud, abuse, and security incidents</li>
              <li>Comply with legal obligations and respond to lawful requests</li>
              <li>Analyze usage patterns to improve our platform</li>
              <li>Enforce our Terms of Service and policies</li>
            </ul>
          </section>

          {/* Legal Basis */}
          <section aria-labelledby="legal-basis-heading">
            <h2 id="legal-basis-heading" className="text-2xl font-bold text-navy-900 mb-4">4. Legal Basis for Processing (Kenya Data Protection Act)</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Consent:</strong> Marketing communications, optional profile fields, cookie preferences</li>
              <li><strong>Contract Performance:</strong> Providing investigation services, account management, subscription billing</li>
              <li><strong>Legitimate Interests:</strong> Platform security, fraud prevention, service improvement, analytics</li>
              <li><strong>Legal Obligation:</strong> Responding to court orders, regulatory requests, tax compliance</li>
              <li><strong>Vital Interests:</strong> Protecting users from imminent harm or fraud</li>
            </ul>
          </section>

          {/* Data Sharing */}
          <section aria-labelledby="sharing-heading">
            <h2 id="sharing-heading" className="text-2xl font-bold text-navy-900 mb-4">5. Information Sharing & Disclosure</h2>
            
            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.1 We Do Not Sell Your Data</h3>
            <p className="text-gray-700">We do not sell personal information to third parties.</p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.2 Sharing with Your Consent</h3>
            <p className="text-gray-700">We share information when you explicitly authorize it (e.g., making your business profile public, responding to reports).</p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.3 Service Providers</h3>
            <p className="text-gray-700">We engage processors for hosting (Vercel, Supabase), email (Resend/SendGrid), payments (Pesapal/Flutterwave/Stripe), analytics, and security services. They process data only on our behalf under contractual obligations.</p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.4 Legal Requirements</h3>
            <p className="text-gray-700">We may disclose information to comply with law, protect rights, or prevent harm.</p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.5 Business Transfers</h3>
            <p className="text-gray-700">In a merger, acquisition, or asset sale, your information may be transferred with appropriate notice.</p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">5.6 Public Information</h3>
            <p className="text-gray-700">Verified business profiles, approved reports, and business responses are publicly visible. Your private investigation history is never public.</p>
          </section>

          {/* Data Retention */}
          <section aria-labelledby="retention-heading">
            <h2 id="retention-heading" className="text-2xl font-bold text-navy-900 mb-4">6. Data Retention</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Account Data:</strong> Retained while your account is active, plus 30 days after deletion for recovery</li>
              <li><strong>Investigation History:</strong> Retained per your plan limits (Free: 7 days, Plus: 1 year, Business: 3 years)</li>
              <li><strong>Reports & Evidence:</strong> Retained for 3 years after resolution, or longer if legally required</li>
              <li><strong>Business Profiles:</strong> Retained while claimed, plus 2 years after claim abandonment</li>
              <li><strong>Logs & Analytics:</strong> Retained for 12 months, then aggregated or deleted</li>
              <li><strong>Marketing Data:</strong> Retained until you unsubscribe or 2 years of inactivity</li>
            </ul>
          </section>

          {/* Your Rights */}
          <section aria-labelledby="rights-heading">
            <h2 id="rights-heading" className="text-2xl font-bold text-navy-900 mb-4">7. Your Rights</h2>
            <p className="text-gray-700 mb-4">Under Kenya's Data Protection Act and other applicable laws, you have the right to:</p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
              <li><strong>Erasure:</strong> Request deletion of your data (subject to legal obligations)</li>
              <li><strong>Restriction:</strong> Limit processing of your data</li>
              <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
              <li><strong>Object:</strong> Object to processing based on legitimate interests or direct marketing</li>
              <li><strong>Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
              <li><strong>Complain:</strong> Lodge a complaint with the Office of the Data Protection Commissioner (Kenya)</li>
            </ul>
            <p className="mt-4 text-gray-700">
              To exercise these rights, contact us at <a href={`mailto:${brandConfig.contact.email}`} className="text-violet-600 hover:underline">{brandConfig.contact.email}</a> or use the account settings in your dashboard.
            </p>
          </section>

          {/* Security */}
          <section aria-labelledby="security-heading">
            <h2 id="security-heading" className="text-2xl font-bold text-navy-900 mb-4">8. Data Security</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Encryption in transit (TLS 1.2+) and at rest (AES-256)</li>
              <li>Row-level security in database (Supabase RLS)</li>
              <li>Role-based access control with principle of least privilege</li>
              <li>Regular security assessments and penetration testing</li>
              <li>Incident response plan with breach notification procedures</li>
              <li>Secure file upload with type validation and virus scanning</li>
              <li>SSRF protection for website investigation endpoints</li>
            </ul>
            <p className="mt-4 text-gray-700">
              No method of transmission or storage is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          {/* International Transfers */}
          <section aria-labelledby="transfers-heading">
            <h2 id="transfers-heading" className="text-2xl font-bold text-navy-900 mb-4">9. International Data Transfers</h2>
            <p className="text-gray-700">
              Our infrastructure is hosted on Vercel (US/EU) and Supabase (US/EU). When we transfer data outside Kenya, 
              we ensure adequate protection through Standard Contractual Clauses, adequacy decisions, or other lawful mechanisms.
            </p>
          </section>

          {/* Children's Privacy */}
          <section aria-labelledby="children-heading">
            <h2 id="children-heading" className="text-2xl font-bold text-navy-900 mb-4">10. Children's Privacy</h2>
            <p className="text-gray-700">
              The Service is not directed to individuals under 18. We do not knowingly collect personal information from children. 
              If you believe a child has provided us with personal information, contact us to have it removed.
            </p>
          </section>

          {/* Changes */}
          <section aria-labelledby="changes-heading">
            <h2 id="changes-heading" className="text-2xl font-bold text-navy-900 mb-4">11. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this policy from time to time. Material changes will be communicated via email and/or 
              prominent notice on the Service. Your continued use after changes constitutes acceptance.
            </p>
          </section>

          {/* Contact */}
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold text-navy-900 mb-4">12. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              For privacy questions, complaints, or to exercise your rights:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Email:</strong> <a href={`mailto:${brandConfig.contact.email}`} className="text-violet-600 hover:underline">{brandConfig.contact.email}</a></li>
              <li><strong>Postal Address:</strong> {brandConfig.legal.address}</li>
              <li><strong>Data Protection Officer:</strong> dpo@{brandConfig.legal.companyName.toLowerCase().replace(/\s+/g, '')}.example</li>
            </ul>
          </section>

          {/* CTA */}
          <section className="text-center pt-8 border-t border-gray-200">
            <Link href="/">
              <Button variant="outline">
                <ChevronRight className="h-5 w-5 mr-2" aria-hidden="true" />
                Back to Home
              </Button>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}