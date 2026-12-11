import type { Metadata } from 'next';
import { PrivacyPolicyClient } from '@/components/PrivacyPolicyClient';

export const metadata: Metadata = {
  title: 'Privacy Policy — Bokrah Retail',
  description:
    'Official Privacy Policy for Bokrah Retail (Android and Windows). Learn how Bokrah Retail collects, uses, stores, protects, and deletes user and device data in compliance with Google Play User Data Policy.',
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
