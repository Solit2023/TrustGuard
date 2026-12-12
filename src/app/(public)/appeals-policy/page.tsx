import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ChevronRight, Gavel, Clock, FileText, User, Shield, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Appeals Policy',
  description: 'TrustGuard Appeals Policy - How to appeal moderation decisions, dispute resolution process, and your rights.',
};

const lastUpdated = 'December 11, 2026';

export default function AppealsPolicyPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Appeals Policy
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            Fair process for challenging moderation decisions
          </p>
          <p className="mt-4 text-sm text-violet-200">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-16">
          <section aria-labelledby="purpose-heading">
            <h2 id="purpose-heading" className="text-2xl font-bold text-navy-900 mb-4">1. Purpose</h2>
            <p className="text-gray-700 leading-relaxed">
              This policy establishes a fair, transparent process for appealing moderation decisions on TrustGuard. 
              It applies to reporters whose reports were rejected, and businesses/individuals who are the subject 
              of published reports or moderation actions.
            </p>
            <p className="mt-4 text-gray-700">
              Our commitment: decisions can be wrong. When they are, we provide a meaningful opportunity to be heard 
              and a reasoned review by a different moderator.
            </p>
          </section>

          <section aria-labelledby="appealable-heading">
            <h2 id="appealable-heading" className="text-2xl font-bold text-navy-900 mb-4">2. What Can Be Appealed</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Report rejection (your report was not approved for publication)</li>
              <li>Report approval (a report about you was published)</li>
              <li>Business claim decision (your claim was rejected or approved with conditions)</li>
              <li>Report removal (a report about you was removed, or you believe one should be)</li>
              <li>Verification status decision (your business verification was denied or revoked)</li>
              <li>Account suspension or termination related to reporting/moderation</li>
              <li>Correction request denial (requested correction to published information was refused)</li>
            </ul>
            <p className="mt-4 text-gray-700">
              <strong>Not appealable:</strong> Automated spam filtering, temporary feature restrictions during investigation, 
              pricing/billing decisions (separate process), or decisions already reviewed on appeal.
            </p>
          </section>

          <section aria-labelledby="who-heading">
            <h2 id="who-heading" className="text-2xl font-bold text-navy-900 mb-4">3. Who Can Appeal</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Reporters:</strong> Person who submitted the original report</li>
              <li><strong>Reported Parties:</strong> Business or individual named in a published report</li>
              <li><strong>Business Claimants:</strong> Person who submitted a business claim</li>
              <li><strong>Authorized Representatives:</strong> Legal counsel or authorized agents with written authorization</li>
            </ul>
            <p className="mt-4 text-gray-700">
              Third parties not directly involved cannot appeal on behalf of others without written authorization.
            </p>
          </section>

          <section aria-labelledby="grounds-heading">
            <h2 id="grounds-heading" className="text-2xl font-bold text-navy-900 mb-4">4. Grounds for Appeal</h2>
            <p className="text-gray-700 mb-4">
              Appeals must be based on one or more of the following:
            </p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Procedural Error:</strong> Moderation process not followed (e.g., no response period given)</li>
              <li><strong>Factual Error:</strong> Decision based on incorrect facts or misinterpretation of evidence</li>
              <li><strong>New Evidence:</strong> Credible evidence not available during initial review</li>
              <li><strong>Policy Misapplication:</strong> Policy interpreted or applied incorrectly</li>
              <li><strong>Bias or Conflict of Interest:</strong> Moderator had undisclosed conflict</li>
              <li><strong>Disproportionate Outcome:</strong> Decision unreasonably harsh given the circumstances</li>
            </ul>
            <p className="mt-4 text-gray-700">
              Disagreement with a correct application of policy is not grounds for appeal.
            </p>
          </section>

          <section aria-labelledby="process-heading">
            <h2 id="process-heading" className="text-2xl font-bold text-navy-900 mb-4">5. Appeal Process</h2>

            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Submit Appeal',
                  description: 'Use the appeal form in your dashboard or email appeals@. Include: decision reference, grounds, new evidence, desired outcome. Must be submitted within 30 days of decision notification.',
                  icon: FileText,
                  deadline: '30 days from decision',
                },
                {
                  step: '2',
                  title: 'Acknowledgment',
                  description: 'We confirm receipt within 2 business days. Appeal assigned to a senior moderator not involved in the original decision.',
                  icon: Shield,
                  deadline: '2 business days',
                },
                {
                  step: '3',
                  title: 'Initial Review',
                  description: 'Senior moderator reviews appeal, original decision, all evidence, and moderation notes. May request clarification from appellant or original moderator.',
                  icon: Gavel,
                  deadline: '10 business days',
                },
                {
                  step: '4',
                  title: 'Decision',
                  description: 'Written decision with reasoning: uphold, overturn, modify, or remand for reconsideration. Sent to appellant and relevant parties.',
                  icon: User,
                  deadline: '15 business days total',
                },
                {
                  step: '5',
                  title: 'Implementation',
                  description: 'If overturned/modified: report unpublished/corrected, claim reprocessed, verification updated. All parties notified. Audit log updated.',
                  icon: Clock,
                  deadline: '5 business days',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-violet-600">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-navy-900">{item.title}</h3>
                      <span className="text-sm text-violet-600 font-medium">{item.deadline}</span>
                    </div>
                    <p className="text-gray-700 mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="evidence-heading">
            <h2 id="evidence-heading" className="text-2xl font-bold text-navy-900 mb-4">6. Evidence in Appeals</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>New evidence must be credible, relevant, and not previously available</li>
              <li>Explain why evidence wasn't available during initial review</li>
              <li>Expert opinions, official documents, court orders carry significant weight</li>
              <li>Screenshots must be unaltered; originals may be requested</li>
              <li>Hearsay and anonymous statements given minimal weight</li>
              <li>Evidence obtained illegally may be excluded</li>
            </ul>
          </section>

          <section aria-labelledby="outcomes-heading">
            <h2 id="outcomes-heading" className="text-2xl font-bold text-navy-900 mb-4">7. Possible Outcomes</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Upheld:</strong> Original decision stands; detailed reasoning provided</li>
              <li><strong>Overturned:</strong> Decision reversed; corrective action taken</li>
              <li><strong>Modified:</strong> Decision changed in part (e.g., report edited rather than removed)</li>
              <li><strong>Remanded:</strong> Returned to original moderator with instructions for reconsideration</li>
              <li><strong>Dismissed:</strong> Appeal frivolous, untimely, or outside scope</li>
            </ul>
            <p className="mt-4 text-gray-700">
              Decisions are final. No further internal appeal. External remedies (court, regulator) remain available.
            </p>
          </section>

          <section aria-labelledby="timelines-heading">
            <h2 id="timelines-heading" className="text-2xl font-bold text-navy-900 mb-4">8. Timelines & Extensions</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Appeal must be filed within 30 calendar days of decision notification</li>
              <li>Acknowledgment within 2 business days</li>
              <li>Decision within 15 business days (complex cases: +10 days with notice)</li>
              <li>Implementation within 5 business days of decision</li>
              <li>Extensions communicated proactively with reasons</li>
              <li>Expedited review available for urgent safety concerns (48 hours)</li>
            </ul>
          </section>

          <section aria-labelledby="costs-heading">
            <h2 id="costs-heading" className="text-2xl font-bold text-navy-900 mb-4">9. Costs & Legal Representation</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>No fee to file an appeal</li>
              <li>You may engage legal counsel at your own expense</li>
              <li>We do not pay appellant's legal costs regardless of outcome</li>
              <li>If appeal is frivolous or abusive, we may restrict future appeals</li>
            </ul>
          </section>

          <section aria-labelledby="confidentiality-heading">
            <h2 id="confidentiality-heading" className="text-2xl font-bold text-navy-900 mb-4">10. Confidentiality</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Appeal submissions and evidence treated as confidential</li>
              <li>Not shared with other parties except as necessary for review</li>
              <li>Decision summary may be shared with affected parties (redacted)</li>
              <li>Full decisions not published; retained for audit</li>
            </ul>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold text-navy-900 mb-4">11. How to File an Appeal</h2>
            <p className="text-gray-700 mb-4">Two methods:</p>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li><strong>Dashboard:</strong> Go to the relevant report/claim → "Appeal Decision" button</li>
              <li><strong>Email:</strong> appeals@{brandConfig.legal.companyName.toLowerCase().replace(/\s+/g, '')}.example with:
                <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                  <li>Decision reference number</li>
                  <li>Your name and contact information</li>
                  <li>Grounds for appeal (see Section 4)</li>
                  <li>New evidence (if any)</li>
                  <li>Desired outcome</li>
                </ul>
              </li>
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