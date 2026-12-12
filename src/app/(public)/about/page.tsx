import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import Link from 'next/link';
import {
  Shield,
  CheckCircle,
  Eye,
  Users,
  Scale,
  BookOpen,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About TrustGuard',
  description: 'Learn about TrustGuard\'s mission to bring transparency to business verification. Our philosophy, team, and commitment to fair, evidence-based investigations.',
};

const values = [
  {
    icon: Shield,
    title: 'Evidence Over Claims',
    description: 'We prioritize verifiable evidence over assertions. Every finding shows its source and verification status.',
  },
  {
    icon: Scale,
    title: 'Fairness First',
    description: 'Businesses have a right to respond. Reports are moderated. No pay-to-remove, no pay-to-verify.',
  },
  {
    icon: Eye,
    title: 'Transparency by Default',
    description: 'Our methodologies, sources, and limitations are open. You can independently verify our findings.',
  },
  {
    icon: Users,
    title: 'Community Powered',
    description: 'User reports and business responses create a living picture. All submissions are moderated before publication.',
  },
  {
    icon: CheckCircle,
    title: 'No False Guarantees',
    description: 'We never label any business "safe." We present evidence with clear limitations so you can assess risk.',
  },
  {
    icon: BookOpen,
    title: 'Education Focused',
    description: 'Our Safety Centre teaches fraud prevention. We empower users to make better decisions independently.',
  },
];

const commitments = [
  'We will never sell verification outcomes or remove legitimate complaints for payment.',
  'We will always distinguish verified facts from user-reported allegations.',
  'We will give affected businesses a fair opportunity to respond and correct inaccuracies.',
  'We will clearly disclose the limitations of every investigation and data source.',
  'We will protect user privacy and never share search histories with third parties.',
  'We will maintain editorial independence in our moderation and verification decisions.',
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            About {brandConfig.name}
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-3xl">
            Building a global trust intelligence platform — starting with Kenya. Our mission: help people and businesses make more informed decisions before they trust, transact, or share information.
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mission */}
          <section aria-labelledby="mission-heading" className="mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 id="mission-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                  Our Mission
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  The central problem is simple: people frequently make payments, purchase goods, enter business agreements, 
                  or share sensitive information without having enough reliable information about the other party.
                </p>
                <p className="mt-4 text-lg text-gray-600">
                  {brandConfig.name} exists to make it easier to answer critical questions before you commit:
                </p>
                <ul className="mt-6 space-y-3" role="list">
                  {[
                    'Is this business registered and operating legally?',
                    'Does this website have a valid security certificate?',
                    'Has this seller been associated with reported fraudulent activity?',
                    'Are there credible complaints about this company?',
                    'Does the business have independently verifiable contact information?',
                    'What information should I verify before sending money?',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-navy-50 rounded-2xl p-8 border border-navy-100">
                <blockquote className="text-xl text-navy-900 font-medium italic">
                  &ldquo;Trust what you verify. Verify what you trust.&rdquo;
                </blockquote>
                <footer className="mt-4 text-gray-600">
                  &mdash; {brandConfig.name} philosophy
                </footer>
              </div>
            </div>
          </section>

          {/* Values */}
          <section aria-labelledby="values-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="values-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Our Values
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Principles that guide every product decision
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <Card key={index} variant="outlined" padding="lg">
                  <CardHeader>
                    <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-violet-600" aria-hidden="true" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Commitments */}
          <section aria-labelledby="commitments-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="commitments-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Our Commitments
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Non-negotiable promises to our users and the businesses on our platform
              </p>
            </div>

            <Card variant="outlined" padding="lg">
              <ul className="space-y-4" role="list">
                {commitments.map((commitment, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-gray-700">{commitment}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          {/* What We're Not */}
          <section aria-labelledby="not-heading" className="mb-24">
            <h2 id="not-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl text-center mb-4">
              What We&apos;re Not
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
              We believe in being clear about our boundaries
            </p>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'A Guarantee Service',
                  description: 'We do not certify that any business is "safe" or "legitimate." We present available evidence with limitations.',
                },
                {
                  title: 'A Review Platform',
                  description: 'We do not host unmoderated reviews or ratings. All reports go through editorial review before publication.',
                },
                {
                  title: 'A Credit Bureau',
                  description: 'We do not provide credit scores, financial health assessments, or lending recommendations.',
                },
                {
                  title: 'A Law Enforcement Tool',
                  description: 'We are not a substitute for police reports or legal action. We provide information, not enforcement.',
                },
                {
                  title: 'A Marketing Service',
                  description: 'Businesses cannot pay for better verification results, featured placement, or complaint removal.',
                },
                {
                  title: 'A Data Broker',
                  description: 'We do not sell personal data or investigation histories. User privacy is protected by design.',
                },
              ].map((item, index) => (
                <Card key={index} variant="default" padding="lg" className="bg-gray-50 border-gray-200">
                  <CardTitle>{item.title}</CardTitle>
                  <p className="mt-2 text-gray-600">{item.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-navy-900 rounded-2xl p-12 sm:p-16" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-3xl font-bold text-white sm:text-4xl mb-4">
              Ready to start investigating?
            </h2>
            <p className="text-lg text-violet-100 mb-8 max-w-xl mx-auto">
              Join thousands of users making more informed decisions. Free to start.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register?role=consumer">
                <Button size="lg" variant="secondary">
                  <Shield className="h-5 w-5 mr-2" aria-hidden="true" />
                  Start Free Investigation
                </Button>
              </Link>
              <Link href="/register?role=business">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <BookOpen className="h-5 w-5 mr-2" aria-hidden="true" />
                  Claim Your Business
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}