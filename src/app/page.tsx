import { getLatestRelease } from '@/lib/github';
import { HomeClient } from '@/components/HomeClient';

export const revalidate = 300;

export default async function HomePage() {
  const latestRelease = await getLatestRelease();
  return <HomeClient latestRelease={latestRelease} />;
}
