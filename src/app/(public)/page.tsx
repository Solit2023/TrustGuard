'use client';

import { brandConfig } from '@/config/brand';
import { pricingConfig } from '@/config/pricing';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import {
  Search,
  Shield,
  CheckCircle,
  AlertTriangle,
  Eye,
  Building,
  Globe,
  Users,
  Bell,
  ArrowRight,
  ChevronRight,
  Star,
} from 'lucide-react';

const capabilities = [
  {
    icon: Shield,
    title: 'Business Identity Checks',
    description: 'Verify business registration, ownership, and operational status against official records.',
  },
  {
    icon: Globe,
    title: 'Website Safety Checks',
    description: 'Analyze domains for SSL, malware, phishing, and suspicious characteristics.',
  },
  {
    icon: Building,
    title: 'Seller Investigations',
    description: 'Research online sellers and marketplaces before making purchases.',
  },
  {
    icon: AlertTriangle,
    title: 'Reported Incident Info',
    description: 'Access community-reported concerns and moderated fraud alerts.',
  },
  {
    icon: CheckCircle,
    title: 'Verification Profiles',
    description: 'Businesses can establish verified profiles with submitted evidence.',
  },
  {
    icon: Bell,
    title: 'Reputation Monitoring',
    description: 'Get alerts when new information appears about businesses you track.',
  },
];

const howItWorksSteps = [
  {
    number: '01',
    title: 'Search',
    description: 'Enter a business name, seller, website URL, or registration number to begin your investigation.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Investigate',
    description: 'Review available records, verification statuses, reported concerns, and source attribution for each finding.',
    icon: Eye,
  },
  {
    number: '03',
    title: 'Decide',
    description: 'Use the evidence-backed insights to make a more informed decision before you trust, transact, or share.',
    icon: CheckCircle,
  },
];

const faqs = [
  {
    question: 'What types of businesses can I investigate?',
    answer: 'You can investigate any registered business, online seller, or website. Our platform currently focuses on Kenya with plans to expand internationally. Search by business name, trading name, website URL, or registration number.',
  },
  {
    question: 'How accurate are the investigation results?',
    answer: 'We clearly label every data point with its verification status: verified from official sources, corroborated independently, submitted by the business, reported by users, or unverified. We never present unverified information as fact.',
  },
  {
    question: 'Can businesses pay to remove negative reports?',
    answer: 'No. A paid subscription never removes legitimate complaints or buys a better verification result. All reports go through a moderation process, and businesses have a right to respond, but outcomes are based on evidence, not payment.',
  },
  {
    question: 'Is my search history private?',
    answer: 'Yes. Your investigation history is private to your account. We do not share what you search for with third parties or the businesses you investigate.',
  },
  {
    question: 'How do I report a suspicious business or website?',
    answer: 'Use the "Report a Concern" feature. You can submit details, evidence, and choose to remain anonymous. All reports are reviewed by our moderation team before publication.',
  },
  {
    question: 'What happens after I submit a business claim?',
    answer: 'Our team reviews your submitted evidence (authorization documents, ID, etc.). You\'ll receive updates on the status. If approved, you gain management access to the business profile. If rejected, you\'ll receive an explanation.',
  },
];

const pricingPlans = pricingConfig.getPlansForAudience('consumer');

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 pt-20 pb-28 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-40" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
              Know Who You&apos;re Dealing With Before You Pay
            </h1>
            <p className="mt-6 text-lg text-violet-100 max-w-2xl">
              {brandConfig.description}
            </p>
            
            {/* Search Interface */}
            <div className="mt-8 bg-white rounded-xl p-4 shadow-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Business name, website URL, registration number..."
                    className="w-full pl-12 pr-4 py-3.5 text-base bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-colors"
                    aria-label="Search for a business, website, or seller"
                    autoComplete="off"
                  />
                </div>
                <Button size="lg" className="w-full sm:w-auto px-8">
                  <span className="flex items-center gap-2">
                    Investigate
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </Button>
              </div>
              <p className="mt-3 text-sm text-gray-500 text-center sm:text-left">
                Try: &quot;Acme Corp&quot; • &quot;example.com&quot; • &quot;KE/BRS/2024/123456&quot;
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/register?role=consumer">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                  <Shield className="h-5 w-5 mr-2" aria-hidden="true" />
                  Investigate a Business
                </Button>
              </Link>
              <Link href="/register?role=business">
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                  <Building className="h-5 w-5 mr-2" aria-hidden="true" />
                  Protect Your Business
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl" />
        </div>
      </section>

      <main id="main-content">
        {/* Trust Explanation */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="trust-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="trust-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Why verify before you trust?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Every day, people make payments, share data, and sign agreements with businesses they know little about. 
                TrustGuard helps you access available verification information so you can make informed decisions.
              </p>
            </div>
            
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <Card variant="outlined" padding="lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-violet-600" aria-hidden="true" />
                  </div>
                  <CardTitle>Transparent Evidence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Every finding shows its source, verification status, and date checked. You see exactly what we know and how we know it.
                  </p>
                </CardContent>
              </Card>
              
              <Card variant="outlined" padding="lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="h-6 w-6 text-emerald-600" aria-hidden="true" />
                  </div>
                  <CardTitle>No False Guarantees</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    We don't claim any business is "safe." We present available evidence with clear limitations so you can assess risk yourself.
                  </p>
                </CardContent>
              </Card>
              
              <Card variant="outlined" padding="lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-blue-600" aria-hidden="true" />
                  </div>
                  <CardTitle>Community Powered</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    User reports and business responses create a living picture. All submissions are moderated before publication.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 sm:py-24 bg-gray-50" aria-labelledby="how-it-works-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="how-it-works-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                How it works
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Three steps to better decisions
              </p>
            </div>
            
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {howItWorksSteps.map((step, index) => (
                <Card key={step.number} variant="outlined" padding="lg" className="relative">
                  <div className="absolute -top-3 left-6 bg-white px-2 text-2xl font-bold text-violet-600">
                    {step.number}
                  </div>
                  <CardHeader className="pt-8">
                    <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                      <step.icon className="h-6 w-6 text-violet-600" aria-hidden="true" />
                    </div>
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/how-it-works">
                <Button variant="outline" size="lg">
                  Learn more about the process
                  <ChevronRight className="h-5 w-5 ml-2" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Platform Capabilities */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="capabilities-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="capabilities-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Platform capabilities
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Tools for investigating businesses, websites, and sellers
              </p>
            </div>
            
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability, index) => (
                <Card key={index} variant="default" padding="lg" className="group hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-navy-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-100 transition-colors">
                      <capability.icon className="h-6 w-6 text-navy-600 group-hover:text-violet-600 transition-colors" aria-hidden="true" />
                    </div>
                    <CardTitle>{capability.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{capability.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* For Individuals */}
        <section className="py-16 sm:py-24 bg-navy-900" aria-labelledby="individuals-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 id="individuals-heading" className="text-3xl font-bold text-white sm:text-4xl">
                  For individuals
                </h2>
                <p className="mt-4 text-lg text-violet-100">
                  Shopping online? Dealing with an unfamiliar seller? Before you send money, investigate the business or website.
                </p>
                <ul className="mt-8 space-y-4" role="list">
                  {[
                    'Search businesses by name, website, or registration number',
                    'Check website safety: SSL, malware, domain age, redirects',
                    'See reported concerns from other users',
                    'Save investigations and get alerts on updates',
                    'Access the Safety Centre for fraud prevention guides',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-violet-100">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/register?role=consumer">
                    <Button size="lg" variant="secondary">
                      <Shield className="h-5 w-5 mr-2" aria-hidden="true" />
                      Start Investigating Free
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
                  <div className="space-y-4">
                    {[
                      { label: 'Business Search', status: 'Verified', statusColor: 'text-emerald-400' },
                      { label: 'Website Check', status: 'Warning', statusColor: 'text-amber-400' },
                      { label: 'Seller Investigation', status: 'Unverified', statusColor: 'text-gray-400' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <span className="text-white font-medium">{item.label}</span>
                        <Badge variant="verification" status={item.status.toLowerCase()} className={item.statusColor}>
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* For Businesses */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="businesses-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="bg-navy-50 rounded-2xl p-8 border border-navy-100">
                  <div className="space-y-4">
                    {[
                      { label: 'Profile Status', value: 'Verified', color: 'text-emerald-600' },
                      { label: 'Verification Tier', value: 'Enhanced', color: 'text-violet-600' },
                      { label: 'Reports This Month', value: '0', color: 'text-navy-600' },
                      { label: 'Profile Views', value: '1,234', color: 'text-navy-600' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100">
                        <span className="text-gray-600">{item.label}</span>
                        <span className="font-semibold {item.color}">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h2 id="businesses-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                  For businesses
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Establish credibility, manage your public profile, and monitor your reputation. Verified businesses build trust faster.
                </p>
                <ul className="mt-8 space-y-4" role="list">
                  {[
                    'Claim and verify your business profile with official documents',
                    'Display a verification badge that customers recognize',
                    'Respond to reports and correct inaccurate information',
                    'Monitor mentions and new reports about your business',
                    'Access analytics on profile views and search appearances',
                    'Team management for multiple authorized representatives',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/register?role=business">
                    <Button size="lg" variant="primary">
                      <Building className="h-5 w-5 mr-2" aria-hidden="true" />
                      Claim Your Business
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Transparency */}
        <section className="py-16 sm:py-24 bg-gray-50" aria-labelledby="trust-transparency-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="trust-transparency-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Trust &amp; transparency
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                How we handle information and maintain integrity
              </p>
            </div>
            
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Verified vs. Reported',
                  description: 'We clearly distinguish facts from official sources, user submissions, and unverified claims. Every data point has a status badge.',
                },
                {
                  title: 'Source Attribution',
                  description: 'Every verification result shows its source, date checked, and confidence level. You can independently verify our findings.',
                },
                {
                  title: 'Right to Reply',
                  description: 'Businesses can respond to reports, request corrections, and appeal moderation decisions through a fair process.',
                },
                {
                  title: 'No Pay-to-Play',
                  description: 'Subscriptions never remove legitimate complaints or guarantee verification. Our integrity is not for sale.',
                },
              ].map((item, index) => (
                <Card key={index} variant="outlined" padding="lg">
                  <CardTitle>{item.title}</CardTitle>
                  <p className="mt-2 text-gray-600">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-16 sm:py-24 bg-white" aria-labelledby="pricing-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="pricing-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Start free. Upgrade when you need more. All plans include a 14-day trial of paid features.
              </p>
            </div>
            
            <div className="mt-12 grid gap-8 lg:grid-cols-4">
              {pricingPlans.map((plan) => (
                <Card 
                  key={plan.slug} 
                  variant={plan.isPopular ? 'outlined' : 'default'} 
                  padding="lg"
                  className={plan.isPopular ? 'border-violet-500 relative' : ''}
                >
                  {plan.isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="success" className="text-sm">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-navy-900">{plan.name}</h3>
                    <p className="mt-1 text-sm text-gray-600">{plan.description}</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-navy-900">
                      {pricingConfig.formatPrice(plan.priceAmount, plan.priceCurrency)}
                    </span>
                    <span className="text-gray-500">/month</span>
                    {plan.priceAmount > 0 && (
                      <p className="mt-1 text-sm text-gray-500">
                        {pricingConfig.formatPrice(pricingConfig.calculateAnnualPrice(plan.priceAmount), plan.priceCurrency)}/year
                        <span className="text-emerald-600 font-medium ml-2">({pricingConfig.annualDiscountPercent}% off)</span>
                      </p>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8" role="list">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/register?plan=${plan.slug}`}>
                    <Button 
                      className="w-full" 
                      variant={plan.isPopular ? 'primary' : 'outline'}
                      size="lg"
                    >
                      {plan.priceAmount === 0 ? 'Start Free' : 'Get Started'}
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/pricing">
                <Button variant="ghost" size="lg">
                  View all plans and features
                  <ChevronRight className="h-5 w-5 ml-2" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-24 bg-gray-50" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="faq-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>
            
            <div className="mt-12 max-w-3xl mx-auto">
              <dl className="space-y-4" role="list">
                {faqs.map((faq, index) => (
                  <div key={index} className="group">
                    <dt>
                      <button 
                        className="w-full text-left flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-violet-300 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500"
                        aria-expanded="false"
                      >
                        <span className="font-medium text-navy-900">{faq.question}</span>
                        <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-violet-500 transition-transform duration-200 group-data-[open=true]:rotate-90" aria-hidden="true" />
                      </button>
                    </dt>
                    <dd className="mt-2 text-gray-600 hidden group-data-[open=true]:block animate-fade-in">
                      <p className="px-4 pb-4">{faq.answer}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}