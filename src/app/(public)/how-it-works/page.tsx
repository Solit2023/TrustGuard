import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import {
  Search,
  Eye,
  CheckCircle,
  Shield,
  FileText,
  AlertTriangle,
  Clock,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Learn how TrustGuard investigates businesses, websites, and sellers. Understand our verification process, evidence sources, and how to interpret results.',
};

const steps = [
  {
    number: '01',
    title: 'Search',
    icon: Search,
    description: 'Enter a business name, seller, website URL, or registration number.',
    details: [
      'Search by business name, trading name, or website',
      'Use registration numbers where supported (e.g., KE/BRS/2024/123456)',
      'Select country for jurisdiction-specific checks',
      'Anonymous searches available without an account',
    ],
  },
  {
    number: '02',
    title: 'Investigate',
    icon: Eye,
    description: 'We check multiple sources and compile a structured report.',
    details: [
      'Business registry verification (where available)',
      'Website security analysis: SSL, malware, domain reputation',
      'Cross-reference with user reports and moderated complaints',
      'Check for impersonation alerts and official warnings',
      'Each data point shows source, status, and date checked',
    ],
  },
  {
    number: '03',
    title: 'Review Results',
    icon: FileText,
    description: 'Get a clear investigation report with evidence and limitations.',
    details: [
      'Verification status badges for every field',
      'Risk indicators with severity levels and evidence',
      'Source attribution for independent verification',
      'Clear limitations and confidence disclosure',
      'Export option for your records (PDF coming soon)',
    ],
  },
  {
    number: '04',
    title: 'Decide',
    icon: CheckCircle,
    description: 'Use the findings to make a more informed decision.',
    details: [
      'No "safe/unsafe" labels — just evidence',
      'Suggested precautions based on findings',
      'Save investigations for future reference',
      'Set up alerts for ongoing monitoring',
      'Report concerns if you find new information',
    ],
  },
];

const verificationSources = [
  { name: 'Government Registries', type: 'Official business registration records', status: 'Available in supported countries' },
  { name: 'SSL/TLS Certificates', type: 'Certificate validity, issuer, expiry', status: 'Real-time check' },
  { name: 'Domain Records', type: 'WHOIS, DNS, registration history', status: 'Real-time check' },
  { name: 'Threat Intelligence', type: 'Google Web Risk, URLScan.io, etc.', status: 'API integration' },
  { name: 'User Reports', type: 'Community-submitted concerns', status: 'Moderated before publication' },
  { name: 'Business Submissions', type: 'Verified business evidence', status: 'Reviewed by our team' },
];

const limitations = [
  'Not all countries have accessible digital business registries',
  'Website checks cannot detect all forms of fraud or deception',
  'User reports are allegations until verified by our team',
  'Newly registered businesses may have limited public records',
  'We cannot access private databases or confidential records',
  'Results reflect information available at time of check',
];

export default function HowItWorksPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            How TrustGuard Investigations Work
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            A transparent, evidence-based process for investigating businesses, websites, and sellers before you trust.
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Process Steps */}
          <section aria-labelledby="process-heading" className="mb-24">
            <h2 id="process-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl text-center mb-4">
              The Investigation Process
            </h2>
            <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-16">
              Four steps from search to informed decision
            </p>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <article 
                  key={step.number} 
                  className="grid lg:grid-cols-4 gap-8 items-start"
                >
                  <div className="lg:col-span-1 flex flex-col items-center lg:items-start">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 bg-violet-100 rounded-xl flex items-center justify-center">
                        <step.icon className="h-8 w-8 text-violet-600" aria-hidden="true" />
                      </div>
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-2 text-2xl font-bold text-violet-600">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-navy-900 text-center lg:text-left w-full">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-gray-600 text-center lg:text-left">{step.description}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <Card variant="outlined" padding="lg">
                      <ul className="space-y-3" role="list">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="text-gray-700">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Verification Sources */}
          <section aria-labelledby="sources-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="sources-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Verification Sources
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                We check multiple independent sources and clearly attribute every finding
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {verificationSources.map((source, index) => (
                <Card key={index} variant="default" padding="lg">
                  <CardHeader>
                    <CardTitle>{source.name}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">{source.type}</p>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="info" className="text-xs">
                      {source.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Limitations */}
          <section aria-labelledby="limitations-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="limitations-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Important Limitations
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Understanding what investigations can and cannot tell you
              </p>
            </div>

            <Card variant="outlined" padding="lg" className="border-amber-200 bg-amber-50">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">
                    Investigations are not guarantees
                  </h3>
                  <ul className="space-y-2 text-amber-800" role="list">
                    {limitations.map((limitation, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="flex-shrink-0">•</span>
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-amber-800 font-medium">
                    Always use investigation results as one input among many. Consult official sources directly for critical decisions.
                  </p>
                </div>
              </div>
            </Card>
          </section>

          {/* Verification Statuses */}
          <section aria-labelledby="statuses-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="statuses-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Understanding Verification Statuses
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Every data point in an investigation carries a clear status label
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { status: 'Verified', color: 'success', description: 'Confirmed from an official or authoritative source', icon: CheckCircle },
                { status: 'Corroborated', color: 'info', description: 'Independently confirmed from multiple sources', icon: Shield },
                { status: 'Submitted by Business', color: 'default', description: 'Provided by the business during verification', icon: FileText },
                { status: 'User Reported', color: 'warning', description: 'Submitted by a community member, moderated', icon: AlertTriangle },
                { status: 'Unverified', color: 'default', description: 'No independent confirmation available', icon: Clock },
                { status: 'Unavailable', color: 'default', description: 'Source not accessible or check not performed', icon: Clock },
              ].map((item, index) => (
                <Card key={index} variant="outlined" padding="lg">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                    <span className="font-semibold text-navy-900">{item.status}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl mb-4">
              Ready to investigate?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
              Start your first investigation free. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register?role=consumer">
                <Button size="lg" variant="primary">
                  <Search className="h-5 w-5 mr-2" aria-hidden="true" />
                  Investigate a Business
                </Button>
              </Link>
              <Link href="/safety-centre">
                <Button size="lg" variant="outline">
                  Visit Safety Centre
                  <ChevronRight className="h-5 w-5 ml-2" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}