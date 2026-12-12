import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'TrustGuard Terms of Service - The terms and conditions governing your use of our business verification and trust intelligence platform.',
};

const lastUpdated = 'December 11, 2026';
const effectiveDate = 'December 11, 2026';

export default function TermsOfServicePage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Terms of Service
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            Terms and conditions for using TrustGuard
          </p>
          <p className="mt-4 text-sm text-violet-200">
            Last updated: {lastUpdated} • Effective: {effectiveDate}
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-16">
          <section aria-labelledby="acceptance-heading">
            <h2 id="acceptance-heading" className="text-2xl font-bold text-navy-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing or using TrustGuard's website, applications, APIs, and services (collectively, the "Service"), 
              you agree to be bound by these Terms of Service ("Terms"). If you do not agree, do not use the Service.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              These Terms constitute a legally binding agreement between you and {brandConfig.legal.companyName} 
              ("{brandConfig.name}", "we", "us", "our"). They govern your access to and use of the Service, including 
              all features, content, and functionality.
            </p>
          </section>

          <section aria-labelledby="definitions-heading">
            <h2 id="definitions-heading" className="text-2xl font-bold text-navy-900 mb-4">2. Key Definitions</h2>
            <dl className="space-y-4 text-gray-700">
              <div>
                <dt className="font-semibold text-navy-900">"Content"</dt>
                <dd className="ml-4 mt-1">All text, graphics, images, reports, data, and materials on the Service</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">"Investigation"</dt>
                <dd className="ml-4 mt-1">A structured search and analysis of a business, website, or seller</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">"Report"</dt>
                <dd className="ml-4 mt-1">A user submission alleging fraudulent, deceptive, or concerning activity</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">"Business Profile"</dt>
                <dd className="ml-4 mt-1">A public or private page representing a business entity on our platform</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">"Verification"</dt>
                <dd className="ml-4 mt-1">The process of confirming information against authoritative sources</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">"Subscriber"</dt>
                <dd className="ml-4 mt-1">A user with an active paid subscription plan</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="accounts-heading">
            <h2 id="accounts-heading" className="text-2xl font-bold text-navy-900 mb-4">3. Accounts & Registration</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>You must be at least 18 years old to create an account</li>
              <li>Provide accurate, current, and complete information during registration</li>
              <li>Maintain the security of your credentials; you are responsible for all activity under your account</li>
              <li>Notify us immediately of any unauthorized use or security breach</li>
              <li>One account per person; business accounts may have multiple authorized team members</li>
              <li>We may refuse or terminate accounts at our discretion for violations</li>
            </ul>
          </section>

          <section aria-labelledby="service-heading">
            <h2 id="service-heading" className="text-2xl font-bold text-navy-900 mb-4">4. Service Description</h2>
            <p className="text-gray-700 mb-4">
              TrustGuard provides business verification, website safety checks, seller investigations, report submission 
              and moderation, business profile management, reputation monitoring, and related services.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">4.1 No Guarantees</h3>
            <p className="text-gray-700 mb-4">
              <strong>Investigations are not guarantees of safety, legitimacy, or accuracy.</strong> We present available 
              evidence with clear source attribution, verification statuses, and limitations. You must independently 
              evaluate information before making decisions.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">4.2 Service Availability</h3>
            <p className="text-gray-700 mb-4">
              We strive for high availability but do not guarantee uninterrupted access. Features may vary by country, 
              plan, and data source availability. Some integrations require third-party API access.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">4.3 Changes to Service</h3>
            <p className="text-gray-700">
              We may modify, suspend, or discontinue any feature with reasonable notice. Material changes to paid 
              features will be communicated to affected subscribers.
            </p>
          </section>

          <section aria-labelledby="subscriptions-heading">
            <h2 id="subscriptions-heading" className="text-2xl font-bold text-navy-900 mb-4">5. Subscriptions & Payments</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Paid plans auto-renew unless cancelled before the billing period ends</li>
              <li>Prices are in Kenyan Shillings (KES) unless otherwise stated; taxes added where applicable</li>
              <li>14-day free trial on all paid plans; cancel anytime during trial without charge</li>
              <li>14-day money-back guarantee on first payment; contact support for refunds</li>
              <li>Upgrades take effect immediately; downgrades at period end</li>
              <li>Cancelled subscriptions remain active until period end; no prorated refunds</li>
              <li>Payment processing via third parties (Pesapal, Flutterwave, Stripe); their terms apply</li>
              <li>Failed payments may result in service suspension; we will notify you</li>
            </ul>
          </section>

          <section aria-labelledby="user-content-heading">
            <h2 id="user-content-heading" className="text-2xl font-bold text-navy-900 mb-4">6. User Content & Conduct</h2>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">6.1 Your Content</h3>
            <p className="text-gray-700 mb-4">
              You retain ownership of content you submit (reports, evidence, business information, responses). 
              By submitting, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, 
              modify, publish, and distribute such content in connection with the Service.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">6.2 Prohibited Conduct</h3>
            <p className="text-gray-700 mb-4">You agree not to:</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>Submit false, misleading, or defamatory reports or information</li>
              <li>Impersonate any person or entity, or falsely claim affiliation</li>
              <li>Attempt to manipulate verification outcomes or game the system</li>
              <li>Use automated tools to scrape, crawl, or extract data without permission</li>
              <li>Interfere with the Service's security, integrity, or performance</li>
              <li>Use the Service for illegal activities, harassment, or fraud</li>
              <li>Violate any applicable law or regulation</li>
            </ul>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">6.3 Moderation</h3>
            <p className="text-gray-700">
              All reports and business claims are moderated before publication. We reserve the right to reject, 
              edit, or remove content that violates these Terms or our policies. Moderation decisions are final 
              but may be appealed per our Appeals Policy.
            </p>
          </section>

          <section aria-labelledby="business-profiles-heading">
            <h2 id="business-profiles-heading" className="text-2xl font-bold text-navy-900 mb-4">7. Business Profiles & Verification</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Business profiles are created from public records or business submissions</li>
              <li>Claiming a profile requires evidence of authorization (documents reviewed by our team)</li>
              <li>Verification confirms identity and registration; it does not endorse business practices</li>
              <li>Verified status can be revoked if information becomes inaccurate or fraudulent</li>
              <li>Businesses may respond to reports on their profile; responses are moderated</li>
              <li>Paid subscriptions do not guarantee verification, remove complaints, or influence outcomes</li>
            </ul>
          </section>

          <section aria-labelledby="intellectual-property-heading">
            <h2 id="intellectual-property-heading" className="text-2xl font-bold text-navy-900 mb-4">8. Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              The Service and its original content (excluding user submissions) are owned by {brandConfig.legal.companyName} 
              and protected by copyright, trademark, and other laws. Our name, logo, and branding are trademarks.
            </p>
            <p className="text-gray-700">
              You may not copy, modify, distribute, or create derivative works of our proprietary content without 
              written permission. API access requires a separate agreement.
            </p>
          </section>

          <section aria-labelledby="disclaimers-heading">
            <h2 id="disclaimers-heading" className="text-2xl font-bold text-navy-900 mb-4">9. Disclaimers & Limitations of Liability</h2>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">9.1 No Warranties</h3>
            <p className="text-gray-700 mb-4">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, 
              INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, 
              COMPLETENESS, RELIABILITY, OR NON-INFRINGEMENT.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">9.2 Not Professional Advice</h3>
            <p className="text-gray-700 mb-4">
              Investigations are informational only and do not constitute legal, financial, or professional advice. 
              Consult qualified professionals for decisions with significant consequences.
            </p>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">9.3 Limitation of Liability</h3>
            <p className="text-gray-700 mb-4">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, {brandConfig.legal.companyName} SHALL NOT BE LIABLE FOR ANY 
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR LOSS OF PROFITS, DATA, OR 
              BUSINESS OPPORTUNITIES, ARISING FROM YOUR USE OF THE SERVICE.
            </p>
            <p className="text-gray-700">
              Our total liability for any claim shall not exceed the greater of (a) fees you paid in the 12 months 
              preceding the claim, or (b) KES 10,000.
            </p>
          </section>

          <section aria-labelledby="indemnification-heading">
            <h2 id="indemnification-heading" className="text-2xl font-bold text-navy-900 mb-4">10. Indemnification</h2>
            <p className="text-gray-700">
              You agree to indemnify and hold harmless {brandConfig.legal.companyName}, its officers, directors, 
              employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising 
              from your use of the Service, violation of these Terms, or infringement of any third-party rights.
            </p>
          </section>

          <section aria-labelledby="termination-heading">
            <h2 id="termination-heading" className="text-2xl font-bold text-navy-900 mb-4">11. Termination</h2>
            <p className="text-gray-700 mb-4">
              We may suspend or terminate your access for material breach, repeated violations, legal requirements, 
              or operational reasons. You may terminate your account at any time via account settings.
            </p>
            <p className="text-gray-700">
              Upon termination, your right to use the Service ceases. Provisions on IP, disclaimers, liability, 
              and indemnification survive termination.
            </p>
          </section>

          <section aria-labelledby="governing-law-heading">
            <h2 id="governing-law-heading" className="text-2xl font-bold text-navy-900 mb-4">12. Governing Law & Disputes</h2>
            <p className="text-gray-700 mb-4">
              These Terms are governed by the laws of the Republic of Kenya. Disputes shall be resolved in the 
              courts of Nairobi, Kenya, except for small claims which may be brought in your jurisdiction.
            </p>
            <p className="text-gray-700">
              We encourage informal resolution first. Contact support to discuss concerns before formal proceedings.
            </p>
          </section>

          <section aria-labelledby="general-heading">
            <h2 id="general-heading" className="text-2xl font-bold text-navy-900 mb-4">13. General Provisions</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Entire Agreement:</strong> These Terms, Privacy Policy, and policies constitute the entire agreement</li>
              <li><strong>Severability:</strong> If any provision is unenforceable, the remainder continues in effect</li>
              <li><strong>Waiver:</strong> Failure to enforce a right does not waive it</li>
              <li><strong>Assignment:</strong> We may assign these Terms; you may not assign without consent</li>
              <li><strong>Force Majeure:</strong> Not liable for delays due to events beyond our control</li>
              <li><strong>Language:</strong> English version controls; translations are for convenience</li>
            </ul>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold text-navy-900 mb-4">14. Contact Us</h2>
            <p className="text-gray-700 mb-4">Questions about these Terms?</p>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Email:</strong> <a href={`mailto:${brandConfig.contact.email}`} className="text-violet-600 hover:underline">{brandConfig.contact.email}</a></li>
              <li><strong>Postal:</strong> {brandConfig.legal.address}</li>
            </ul>
          </section>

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