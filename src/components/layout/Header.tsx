import Link from 'next/link';
import { brandConfig } from '@/config/brand';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/helpers';

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header className={cn('sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80', className)}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" aria-label={`${brandConfig.name} - Home`}>
              <span className="text-xl font-bold text-navy-900">{brandConfig.name}</span>
            </Link>
            
            <div className="hidden md:flex md:items-center md:gap-6">
              <Link href="/how-it-works" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
                How It Works
              </Link>
              <Link href="/for-individuals" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
                For Individuals
              </Link>
              <Link href="/for-businesses" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
                For Businesses
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
                Pricing
              </Link>
              <Link href="/safety-centre" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
                Safety Centre
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block text-sm font-medium text-gray-700 hover:text-navy-900 transition-colors">
              Log in
            </Link>
            <Link href="/register">
              <Button size="sm" variant="primary">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}