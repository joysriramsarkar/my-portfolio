import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/data/projects';
import ProjectDetail from './ProjectDetail';

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id) || projects.find((p) => p.slug === id.toLowerCase());

  if (!project) return { title: 'Project Not Found' };

  const title = `${project.name} — ${project.nameBn}`;
  const description = project.description;

  return {
    title: `${title} — Case Study`,
    description,
    alternates: {
      canonical: `https://www.joysriram.com/projects/${project.slug}`,
      languages: {
        bn: `https://www.joysriram.com/projects/${project.slug}?lang=bn`,
        en: `https://www.joysriram.com/projects/${project.slug}?lang=en`,
      },
    },
    openGraph: {
      title: `${title} | Joysriram Sarkar`,
      description,
      url: `https://www.joysriram.com/projects/${project.slug}`,
      type: 'article',
      locale: 'bn_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Joysriram Sarkar`,
      description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id) || projects.find((p) => p.slug === id.toLowerCase());

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetail slug={project.slug} />
  );
}
