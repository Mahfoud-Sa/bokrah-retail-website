import type { Metadata } from 'next';
import { getAllReleases } from '@/lib/github';
import { ReleasesClient } from '@/components/ReleasesClient';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'سجل الإصدارات والتحميل — بكرة للمتاجر | Bokrah Retail Releases',
  description:
    'أرشيف الإصدارات الرسمية لنظام بكرة للمتاجر من GitHub مع روابط التحميل المباشرة وسجل التغييرات.',
};

export default async function ReleasesPage() {
  const { releases, latest, fromFallback } = await getAllReleases();
  return (
    <ReleasesClient
      releases={releases}
      latestRelease={latest}
      fromFallback={fromFallback}
    />
  );
}
