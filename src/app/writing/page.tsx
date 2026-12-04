import { getPublishedArticles } from '@/lib/articles';
import WritingList from './WritingList';

export const revalidate = 60;

export default async function WritingPage() {
  const articles = await getPublishedArticles();
  return <WritingList articles={articles} />;
}
