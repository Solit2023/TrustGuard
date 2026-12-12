import { Metadata } from 'next';
import { brandConfig } from '@/config/brand';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import { Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the TrustGuard team. We\'re here to help with investigations, business verification, reporting, and general inquiries.',
};

export default function ContactPage() {
  return (
    <div className="animate-fade-in">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <section className="bg-navy-900 pt-20 pb-16 sm:pt-28 sm:pb-24" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 id="hero-heading" className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Contact Us
          </h1>
          <p className="mt-6 text-lg text-violet-100 max-w-2xl">
            Have questions? We'd love to hear from you. Choose a topic below and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <Card variant="outlined" padding="lg">
                <h3 className="text-lg font-semibold text-navy-900 mb-6">Get in touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-violet-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-medium text-navy-900">Email</h4>
                      <p className="text-gray-600 text-sm">{brandConfig.contact.email}</p>
                      <p className="text-gray-600 text-sm">{brandConfig.contact.supportEmail}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-violet-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-medium text-navy-900">Location</h4>
                      <p className="text-gray-600 text-sm">{brandConfig.legal.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-violet-600" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-medium text-navy-900">Response Time</h4>
                      <p className="text-gray-600 text-sm">We typically respond within 24 hours on business days.</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card variant="outlined" padding="lg">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">Quick links</h3>
                <ul className="space-y-3" role="list">
                  <li><a href="/safety-centre" className="text-violet-600 hover:text-violet-700 text-sm">Visit Safety Centre</a></li>
                  <li><a href="/how-it-works" className="text-violet-600 hover:text-violet-700 text-sm">How It Works</a></li>
                  <li><a href="/pricing" className="text-violet-600 hover:text-violet-700 text-sm">View Pricing</a></li>
                  <li><a href="/report" className="text-violet-600 hover:text-violet-700 text-sm">Report a Concern</a></li>
                  <li><a href="/business/register" className="text-violet-600 hover:text-violet-700 text-sm">Claim Your Business</a></li>
                </ul>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}