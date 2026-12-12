import { MainLayout } from '@/components/layout/MainLayout';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Know Who You\'re Dealing With Before You Pay',
  description: 'Investigate businesses, sellers, and websites before making important decisions. Access available verification information, reported concerns, and evidence-backed insights in one place.',
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <MainLayout>{children}</MainLayout>;
}