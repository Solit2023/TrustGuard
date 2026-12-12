import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ChevronRight, Shield, AlertTriangle, CheckCircle, Clock, FileText, User, Gavel } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Reporting Policy',
  description: 'TrustGuard Reporting Policy - How we handle user reports, moderation process, evidence standards, and publication criteria.',
};

const lastUpdated = 'December 11, 2026';

export default function ReportingPolicyPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Reporting Policy
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            How we handle user reports, moderation, and publication
          </p>
          <p className="mt-4 text-sm text-violet-200">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-16">
          <section aria-labelledby="purpose-heading">
            <h2 id="purpose-heading" className="text-2xl font-bold text-navy-900 mb-4">1. Purpose & Scope</h2>
            <p className="text-gray-700 leading-relaxed">
              This policy governs how TrustGuard handles reports submitted by users about businesses, websites, sellers, 
              and other entities. It covers submission requirements, moderation process, evidence standards, publication 
              criteria, and the rights of reported parties.
            </p>
            <p className="mt-4 text-gray-700">
              Our goal: provide a fair, transparent platform where credible concerns can be shared while protecting 
              against false accusations and ensuring due process for all parties.
            </p>
          </section>

          <section aria-labelledby="what-can-be-reported-heading">
            <h2 id="what-can-be-reported-heading" className="text-2xl font-bold text-navy-900 mb-4">2. What Can Be Reported</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Suspected fraudulent sellers or businesses</li>
              <li>Fake, phishing, or malicious websites</li>
              <li>Impersonation of legitimate businesses or officials</li>
              <li>Misleading business representations or false claims</li>
              <li>Suspected scam activity or advance-fee fraud</li>
              <li>Non-delivery of paid goods/services with evidence</li>
              <li>Counterfeit or misrepresented products</li>
              <li>Business identity theft or brand abuse</li>
              <li>Other trust and safety concerns with supporting evidence</li>
            </ul>
            <p className="mt-4 text-gray-700">
              <strong>We do not accept:</strong> Personal disputes without fraud element, defamatory content without evidence, 
              competitor sabotage reports, reviews of service quality (not fraud), or reports on matters outside our scope.
            </p>
          </section>

          <section aria-labelledby="submission-heading">
            <h2 id="submission-heading" className="text-2xl font-bold text-navy-900 mb-4">3. Submission Requirements</h2>
            <h3 className="text-xl font-semibold text-navy-900 mb-3">3.1 Required Information</h3>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>Subject type (business, website, seller)</li>
              <li>Subject name and/or website URL</li>
              <li>Country/jurisdiction</li>
              <li>Detailed description of the incident or concern</li>
              <li>Date of incident (approximate if exact unknown)</li>
              <li>Reporter contact email (for follow-up; not published)</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">3.2 Evidence Standards</h3>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Screenshots:</strong> Full-page, uncropped, with URL/date visible where possible</li>
              <li><strong>Communications:</strong> Complete message threads, not selective excerpts</li>
              <li><strong>Transactions:</strong> Receipts, confirmations, bank statements (redact sensitive data)</li>
              <li><strong>Documents:</strong> Contracts, invoices, official correspondence</li>
              <li><strong>Technical Evidence:</strong> HAR files, DNS records, SSL cert details for website reports</li>
            </ul>
            <p className="mt-3 text-gray-700">
              <strong>File limits:</strong> 10MB per file, max 5 files. Allowed types: JPG, PNG, WebP, PDF, TXT.
            </p>

            <h3 className="text-xl font-semibold text-navy-900 mt-6 mb-3">3.3 Anonymous Reporting</h3>
            <p className="text-gray-700">
              You may submit reports without publicly revealing your identity. However, anonymous reports:
            </p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside mt-2">
              <li>May have limited verification value</li>
              <li>Cannot be followed up for clarification</li>
              <li>May be weighted less in moderation</li>
              <li>Still require a contact email (kept confidential) for internal use</li>
            </ul>
          </section>

          <section aria-labelledby="moderation-heading">
            <h2 id="moderation-heading" className="text-2xl font-bold text-navy-900 mb-4">4. Moderation Process</h2>
            
            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Submission Received',
                  description: 'Report enters queue. Automated checks for spam, duplicates, completeness.',
                  icon: FileText,
                },
                {
                  step: '2',
                  title: 'Initial Triage',
                  description: 'Moderator reviews for scope, evidence sufficiency, and policy compliance within 48 hours.',
                  icon: Shield,
                },
                {
                  step: '3',
                  title: 'Evidence Assessment',
                  description: 'Evaluate evidence credibility, relevance, and sufficiency. Request more info if needed.',
                  icon: CheckCircle,
                },
                {
                  step: '4',
                  title: 'Fact Verification',
                  description: 'Cross-reference with available sources, business records, prior reports.',
                  icon: Gavel,
                },
                {
                  step: '5',
                  title: 'Decision',
                  description: 'Approve for publication, reject, or request more information. Notify reporter.',
                  icon: User,
                },
                {
                  step: '6',
                  title: 'Notification & Response Period',
                  description: 'Reported party notified and given 14 days to respond before publication.',
                  icon: Clock,
                },
                {
                  step: '7',
                  title: 'Publication',
                  description: 'Approved reports published with moderation notes. Responses published alongside.',
                  icon: AlertTriangle,
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-violet-600">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900">{item.title}</h3>
                    <p className="text-gray-700 mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">4.1 Moderation Outcomes</h3>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Approved:</strong> Published with "Moderated Report" label and source attribution</li>
              <li><strong>Rejected:</strong> Insufficient evidence, out of scope, duplicate, or policy violation</li>
              <li><strong>More Information Requested:</strong> Reporter given 14 days to provide additional evidence</li>
              <li><strong>Disputed:</strong> Reported party challenges; enters dispute resolution</li>
            </ul>
          </section>

          <section aria-labelledby="publication-heading">
            <h2 id="publication-heading" className="text-2xl font-bold text-navy-900 mb-4">5. Publication Criteria</h2>
            <p className="text-gray-700 mb-4">
              Reports are published only when they meet ALL criteria:
            </p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Specific, factual allegations (not vague suspicions)</li>
              <li>Supported by credible evidence (not hearsay alone)</li>
              <li>Relevant to fraud, deception, or trust/safety (not service quality disputes)</li>
              <li>Not defamatory, abusive, or violating privacy rights</li>
              <li>Reporter has been given opportunity to clarify if needed</li>
              <li>Reported party has been notified and given response period</li>
            </ul>
            <p className="mt-4 text-gray-700">
              Published reports show: moderation date, evidence summary (redacted), verification status of each claim, 
              and any business response. Reporter identity is not published.
            </p>
          </section>

          <section aria-labelledby="rights-heading">
            <h2 id="rights-heading" className="text-2xl font-bold text-navy-900 mb-4">6. Rights of Reported Parties</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Notification:</strong> Prompt notice when a report is submitted about them</li>
              <li><strong>Access to Report:</strong> View the report and evidence (redacted for privacy)</li>
              <li><strong>Response Period:</strong> 14 days to submit a response before publication</li>
              <li><strong>Response Publication:</strong> Responses published alongside the report (moderated)</li>
              <li><strong>Correction Request:</strong> Request correction of factual inaccuracies</li>
              <li><strong>Appeal:</strong> Challenge moderation decisions per Appeals Policy</li>
              <li><strong>Evidence Challenge:</strong> Submit counter-evidence for consideration</li>
            </ul>
          </section>

          <section aria-labelledby="prohibited-heading">
            <h2 id="prohibited-heading" className="text-2xl font-bold text-navy-900 mb-4">7. Prohibited Reporting Behavior</h2>
            <p className="text-gray-700 mb-4">
              The following may result in account suspension or report rejection:
            </p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Submitting knowingly false or misleading reports</li>
              <li>Mass-reporting competitors or targeted harassment</li>
              <li>Fabricating or manipulating evidence</li>
              <li>Using reports for extortion, blackmail, or coercion</li>
              <li>Violating privacy by including unnecessary personal information</li>
              <li>Attempting to influence moderators through improper channels</li>
            </ul>
          </section>

          <section aria-labelledby="removal-heading">
            <h2 id="removal-heading" className="text-2xl font-bold text-navy-900 mb-4">8. Report Removal & Correction</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Reports may be removed if: proven false, settled/resolved, legal order, or policy violation</li>
              <li>Corrections published prominently with date and reason</li>
              <li>Businesses may request removal after dispute resolution or legal judgment</li>
              <li>Paid subscriptions never guarantee removal or better outcomes</li>
              <li>Archived versions retained for audit purposes</li>
            </ul>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold text-navy-900 mb-4">9. Contact & Escalation</h2>
            <p className="text-gray-700 mb-4">Questions about a report or moderation decision?</p>
            <ul className="space-y-2 text-gray-700">
              <li><strong>General Questions:</strong> <a href={`mailto:${brandConfig.contact.email}`} className="text-violet-600 hover:underline">{brandConfig.contact.email}</a></li>
              <li><strong>Moderation Appeals:</strong> appeals@{brandConfig.legal.companyName.toLowerCase().replace(/\s+/g, '')}.example</li>
              <li><strong>Urgent Safety Concerns:</strong> safety@{brandConfig.legal.companyName.toLowerCase().replace(/\s+/g, '')}.example</li>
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