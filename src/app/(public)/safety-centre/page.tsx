import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import Link from 'next/link';
import {
  Shield,
  AlertTriangle,
  Eye,
  Lock,
  CreditCard,
  Phone,
  Mail,
  Globe,
  Search,
  CheckCircle,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Safety Centre',
  description: 'Learn how to protect yourself from online fraud. Guides on identifying suspicious websites, investigating businesses, safe payment practices, and reporting concerns.',
};

const guides = [
  {
    icon: Search,
    title: 'How to Investigate Unfamiliar Businesses',
    slug: 'investigate-businesses',
    description: 'Step-by-step guide to researching a company before you transact.',
    topics: ['Search by name, website, or registration number', 'Interpret verification statuses', 'Understand risk indicators', 'Check for reported concerns'],
  },
  {
    icon: Globe,
    title: 'How to Identify Suspicious Websites',
    slug: 'suspicious-websites',
    description: 'Red flags that indicate a website may be fraudulent or unsafe.',
    topics: ['Check SSL certificates and domain age', 'Spot typosquatting and lookalike domains', 'Analyze website content quality', 'Verify contact information'],
  },
  {
    icon: AlertTriangle,
    title: 'Common Online Shopping Scams',
    slug: 'shopping-scams',
    description: 'Recognize the most frequent scam patterns targeting shoppers.',
    topics: ['Fake e-commerce stores', 'Social media marketplace scams', 'Advance fee fraud', 'Non-delivery and counterfeit goods'],
  },
  {
    icon: Lock,
    title: 'How to Recognize Impersonation',
    slug: 'impersonation',
    description: 'Spot when scammers pretend to be legitimate businesses or officials.',
    topics: ['Business email compromise', 'Fake customer support', 'Government agency impersonation', 'Verification badge spoofing'],
  },
  {
    icon: CreditCard,
    title: 'Safe Payment Practices',
    slug: 'safe-payments',
    description: 'Protect your money when paying online or in-person.',
    topics: ['Use protected payment methods', 'Avoid direct bank transfers to unknown parties', 'Verify payment details independently', 'Understand chargeback rights'],
  },
  {
    icon: Shield,
    title: 'What to Do After a Suspicious Transaction',
    slug: 'after-suspicious-transaction',
    description: 'Immediate steps to take if you suspect you\'ve been scammed.',
    topics: ['Contact your bank/payment provider immediately', 'Report to relevant authorities', 'Document everything', 'Monitor your accounts'],
  },
  {
    icon: Mail,
    title: 'How to Report a Concern',
    slug: 'report-concern',
    description: 'Submit effective reports that help protect others.',
    topics: ['What information to include', 'How to attach evidence', 'Anonymous vs. identified reporting', 'What happens after you submit'],
  },
  {
    icon: CheckCircle,
    title: 'How to Interpret Investigation Results',
    slug: 'interpret-results',
    description: 'Understand what TrustGuard verification statuses and risk indicators mean.',
    topics: ['Verification status definitions', 'Risk severity levels', 'Source attribution', 'Limitations and confidence'],
  },
];

const officialResources = [
  {
    name: 'Kenya - Directorate of Criminal Investigations (DCI)',
    description: 'Report cybercrime and online fraud',
    url: 'https://www.dci.go.ke/',
    country: 'KE',
  },
  {
    name: 'Kenya - Communications Authority (CA)',
    description: 'Report online fraud and cyber threats',
    url: 'https://www.ca.go.ke/',
    country: 'KE',
  },
  {
    name: 'Kenya - Central Bank of Kenya (CBK)',
    description: 'Financial fraud and payment complaints',
    url: 'https://www.centralbank.go.ke/',
    country: 'KE',
  },
  {
    name: 'International - IC3 (FBI Internet Crime Complaint Center)',
    description: 'Report internet-enabled crime',
    url: 'https://www.ic3.gov/',
    country: 'US',
  },
  {
    name: 'International - Action Fraud (UK)',
    description: 'UK national fraud reporting centre',
    url: 'https://www.actionfraud.police.uk/',
    country: 'GB',
  },
];

export default function SafetyCentrePage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Safety Centre
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            Learn how to protect yourself from online fraud. Practical guides for investigating businesses, spotting scams, and staying safe online.
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Guides */}
          <section aria-labelledby="guides-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="guides-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Safety Guides
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Practical, step-by-step resources for staying safe online
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide, index) => (
                <Card key={index} variant="outlined" padding="lg" className="group hover:shadow-lg transition-shadow h-full">
                  <CardHeader>
                    <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-200 transition-colors">
                      <guide.icon className="h-6 w-6 text-violet-600" aria-hidden="true" />
                    </div>
                    <CardTitle>{guide.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{guide.description}</p>
                    <ul className="space-y-2 mb-6" role="list">
                      {guide.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                    <Link 
                      href={`/safety-centre/${guide.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-700"
                    >
                      Read guide
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Quick Tips */}
          <section aria-labelledby="quick-tips-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="quick-tips-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Quick Safety Tips
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Shield,
                  title: 'Verify Before You Pay',
                  tip: 'Always investigate unfamiliar businesses on TrustGuard before making payments.',
                },
                {
                  icon: Globe,
                  title: 'Check the Website',
                  tip: 'Look for HTTPS, valid contact info, and a professional domain. Use our website checker.',
                },
                {
                  icon: Lock,
                  title: 'Use Protected Payments',
                  tip: 'Prefer credit cards or payment platforms with buyer protection. Avoid direct bank transfers.',
                },
                {
                  icon: AlertTriangle,
                  title: 'Trust Your Instincts',
                  tip: 'If a deal seems too good to be true, it probably is. Pressure tactics are a red flag.',
                },
              ].map((item, index) => (
                <Card key={index} variant="default" padding="lg" className="bg-gray-50 border-gray-200">
                  <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="h-5 w-5 text-navy-600" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.tip}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Official Resources */}
          <section aria-labelledby="resources-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="resources-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Official Reporting Authorities
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Report fraud directly to law enforcement and regulatory bodies
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {officialResources.map((resource, index) => (
                <Card key={index} variant="outlined" padding="lg">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <ExternalLink className="h-5 w-5 text-violet-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">{resource.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                      <a 
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-700"
                      >
                        Visit site
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card variant="outlined" padding="lg" className="border-amber-200 bg-amber-50">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-2">
                    Links to external sites
                  </h3>
                  <p className="text-amber-800">
                    These links go to official government and law enforcement websites. TrustGuard is not affiliated with these organizations 
                    and does not control their content. Always verify you are on the official site before submitting sensitive information.
                  </p>
                </div>
              </div>
            </Card>
          </section>

          {/* CTA */}
          <section className="text-center" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl mb-4">
              Ready to investigate a business?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
              Use TrustGuard to check businesses, websites, and sellers before you transact.
            </p>
            <Link href="/register?role=consumer">
              <Button size="lg" variant="primary">
                <Search className="h-5 w-5 mr-2" aria-hidden="true" />
                Start Free Investigation
              </Button>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}