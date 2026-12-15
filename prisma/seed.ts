import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { articles } from '../src/data/writing';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not configured.');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      // Never overwrite edits made from the admin panel.
      update: {},
      create: {
        slug: article.slug,
        status: 'published',
        titleEn: article.titleEn,
        titleBn: article.titleBn,
        excerptEn: article.excerptEn,
        excerptBn: article.excerptBn,
        contentEn: article.contentEn.join('\n\n'),
        contentBn: article.contentBn.join('\n\n'),
        category: article.category,
        categoryBn: article.categoryBn,
        readTimeEn: article.readTimeEn,
        readTimeBn: article.readTimeBn,
        publishedAt: new Date(article.date),
      },
    });
  }

  console.log(`Seeded ${articles.length} articles.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
