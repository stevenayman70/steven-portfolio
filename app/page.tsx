import PortfolioHome from '@/components/PortfolioHome';
import { getProjects } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();
  return <PortfolioHome projects={projects} />;
}
