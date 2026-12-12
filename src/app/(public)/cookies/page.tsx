import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'TrustGuard Cookie Policy - How we use cookies and similar tracking technologies on our platform.',
};

const lastUpdated = 'December 11, 2026';

export default function CookiePolicyPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Cookie Policy
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            How we use cookies and similar technologies
          </p>
          <p className="mt-4 text-sm text-violet-200">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-16">
          <section aria-labelledby="what-heading">
            <h2 id="what-heading" className="text-2xl font-bold text-navy-900 mb-4">1. What Are Cookies?</h2>
            <p className="text-gray-700 leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They help websites 
              remember your preferences, understand how you use the site, and provide a better experience. 
              Similar technologies include local storage, session storage, and tracking pixels.
            </p>
          </section>

          <section aria-labelledby="types-heading">
            <h2 id="types-heading" className="text-2xl font-bold text-navy-900 mb-4">2. Types of Cookies We Use</h2>
            
            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.1 Essential Cookies (Always Active)</h3>
            <p className="text-gray-700 mb-4">Required for the Service to function. Cannot be disabled.</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Session Management:</strong> Keep you logged in, maintain security</li>
              <li><strong>CSRF Protection:</strong> Prevent cross-site request forgery attacks</li>
              <li><strong>Load Balancing:</strong> Route requests to healthy servers</li>
              <li><strong>Consent Preferences:</strong> Remember your cookie choices</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.2 Functional Cookies</h3>
            <p className="text-gray-700 mb-4">Enable enhanced features and personalization.</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Language/Region:</strong> Remember your preferred locale</li>
              <li><strong>Dashboard Preferences:</strong> Saved filters, view modes, column visibility</li>
              <li><strong>Search History:</strong> Recent searches for quick access (authenticated users)</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.3 Analytics Cookies</h3>
            <p className="text-gray-700 mb-4">Help us understand usage to improve the Service.</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Page Views:</strong> Which pages are visited, time on page</li>
              <li><strong>Feature Usage:</strong> Which tools are used, conversion funnels</li>
              <li><strong>Error Tracking:</strong> JavaScript errors, performance metrics</li>
              <li><strong>Providers:</strong> Vercel Analytics, Supabase Insights (privacy-friendly)</li>
            </ul>

            <h3 className="text-xl font-semibold text-navy-900 mt-8 mb-3">2.4 Marketing Cookies</h3>
            <p className="text-gray-700 mb-4">Used for relevant advertising (only with consent).</p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Conversion Tracking:</strong> Measure ad campaign effectiveness</li>
              <li><strong>Retargeting:</strong> Show relevant ads to previous visitors</li>
              <li><strong>Providers:</strong> Google Ads, Meta Pixel (only if you consent)</li>
            </ul>
          </section>

          <section aria-labelledby="third-party-heading">
            <h2 id="third-party-heading" className="text-2xl font-bold text-navy-900 mb-4">3. Third-Party Cookies</h2>
            <p className="text-gray-700 mb-4">
              Some cookies are set by third-party services we integrate with:
            </p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Supabase Auth:</strong> Authentication session cookies</li>
              <li><strong>Vercel:</strong> Analytics and performance cookies</li>
              <li><strong>Payment Providers:</strong> Pesapal, Flutterwave, Stripe session cookies</li>
              <li><strong>Email Providers:</strong> Resend/SendGrid tracking pixels in emails</li>
              <li><strong>OAuth Providers:</strong> Google, Microsoft authentication cookies</li>
            </ul>
          </section>

          <section aria-labelledby="consent-heading">
            <h2 id="consent-heading" className="text-2xl font-bold text-navy-900 mb-4">4. Your Choices & Consent</h2>
            <ul className="space-y-3 text-gray-700 list-disc list-inside">
              <li>Essential cookies cannot be disabled; they are necessary for the Service</li>
              <li>Functional, analytics, and marketing cookies require your consent (opt-in)</li>
              <li>You can change preferences anytime via the cookie banner or account settings</li>
              <li>Browser settings can block/delete cookies, but may break functionality</li>
              <li>Withdrawing consent does not affect processing before withdrawal</li>
            </ul>
          </section>

          <section aria-labelledby="manage-heading">
            <h2 id="manage-heading" className="text-2xl font-bold text-navy-900 mb-4">5. Managing Cookies</h2>
            <p className="text-gray-700 mb-4">
              Most browsers allow you to control cookies:
            </p>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>Chrome: Settings → Privacy → Cookies</li>
              <li>Firefox: Options → Privacy → Cookies</li>
              <li>Safari: Preferences → Privacy → Cookies</li>
              <li>Edge: Settings → Cookies and site permissions</li>
            </ul>
            <p className="mt-4 text-gray-700">
              For opt-out of advertising cookies, visit <a href="https://www.aboutads.info/choices/" className="text-violet-600 hover:underline" target="_blank" rel="noopener noreferrer">AboutAds</a> 
              or <a href="https://www.networkadvertising.org/choices/" className="text-violet-600 hover:underline" target="_blank" rel="noopener noreferrer">NAI</a>.
            </p>
          </section>

          <section aria-labelledby="duration-heading">
            <h2 id="duration-heading" className="text-2xl font-bold text-navy-900 mb-4">6. Cookie Duration</h2>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li><strong>Session Cookies:</strong> Deleted when you close your browser</li>
              <li><strong>Persistent Cookies:</strong> Remain for set period (typically 30 days to 1 year)</li>
              <li><strong>Authentication Tokens:</strong> 30 days (refreshable), updated on activity</li>
              <li><strong>Analytics Cookies:</strong> Up to 13 months</li>
              <li><strong>Consent Records:</strong> 12 months</li>
            </ul>
          </section>

          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="text-2xl font-bold text-navy-900 mb-4">7. Contact Us</h2>
            <p className="text-gray-700 mb-4">Questions about cookies?</p>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Email:</strong> <a href={`mailto:${brandConfig.contact.email}`} className="text-violet-600 hover:underline">{brandConfig.contact.email}</a></li>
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