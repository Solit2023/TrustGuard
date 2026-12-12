import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { pricingConfig } from '@/config/pricing';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { CheckCircle, ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for individuals and businesses. Start free, upgrade when you need more. All plans include a 14-day trial of paid features.',
};

export default function PricingPage() {
  const consumerPlans = pricingConfig.getPlansForAudience('consumer');
  const businessPlans = pricingConfig.getPlansForAudience('business');

  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Simple, transparent pricing
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            Start free. Upgrade when you need more. All plans include a 14-day trial of paid features. No hidden fees.
          </p>
          
          {/* Billing Toggle */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="text-violet-100">Monthly</span>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-violet-600/20">
              <span className="absolute left-1 h-4 w-4 rounded-full bg-violet-600 transition-transform" />
            </div>
            <span className="text-violet-100 font-medium">Annual</span>
            <Badge variant="success" className="text-xs ml-2">
              Save {pricingConfig.annualDiscountPercent}%
            </Badge>
          </div>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Consumer Plans */}
          <section aria-labelledby="consumer-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="consumer-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                For Individuals
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Investigate businesses, sellers, and websites before you transact
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {consumerPlans.map((plan) => (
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
          </section>

          {/* Business Plans */}
          <section aria-labelledby="business-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="business-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                For Businesses
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Establish credibility, manage your profile, and monitor your reputation
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {businessPlans.map((plan) => (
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
                      Get Started
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section aria-labelledby="pricing-faq-heading" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 id="pricing-faq-heading" className="text-3xl font-bold text-navy-900 sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  q: 'Can I change plans later?',
                  a: 'Yes, you can upgrade or downgrade at any time. Upgrades take effect immediately. Downgrades take effect at the end of your current billing period.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'All paid plans include a 14-day free trial. You won\'t be charged until the trial ends. Cancel anytime during the trial.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept major credit cards (Visa, Mastercard, Amex) and mobile money payments (M-Pesa) for Kenya. More regional options coming soon.',
                },
                {
                  q: 'Can I cancel anytime?',
                  a: 'Yes, you can cancel your subscription at any time. You\'ll retain access until the end of your current billing period.',
                },
                {
                  q: 'Do you offer refunds?',
                  a: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact support within 14 days for a full refund.',
                },
                {
                  q: 'Are there any hidden fees?',
                  a: 'No. The prices shown are all-inclusive. No setup fees, no per-search charges, no overage fees within your plan limits.',
                },
              ].map((faq, index) => (
                <details key={index} className="group">
                  <summary className="w-full text-left flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-violet-300 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer list-none">
                    <span className="font-medium text-navy-900">{faq.q}</span>
                    <ChevronRight className="h-5 w-5 text-gray-400 group-open:rotate-90 transition-transform duration-200" aria-hidden="true" />
                  </summary>
                  <div className="mt-2 p-4 text-gray-600 animate-fade-in">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-navy-900 rounded-2xl p-12 sm:p-16" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="text-3xl font-bold text-white sm:text-4xl mb-4">
              Still have questions?
            </h2>
            <p className="text-lg text-violet-100 mb-8 max-w-xl mx-auto">
              Contact our team for custom enterprise plans or any other inquiries.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Contact Sales
                <ChevronRight className="h-5 w-5 ml-2" aria-hidden="true" />
              </Button>
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}