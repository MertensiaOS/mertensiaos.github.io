import defaultMdxComponents from 'fumadocs-ui/mdx';
import {
  DocsBody,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/docs/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { repository } from '@/lib/project';
import { source } from '@/lib/source';

type Props = PageProps<'/docs/[[...slug]]'>;

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return { title: page.data.title };
}

export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();

  const Content = page.data.body;
  const file = page.slugs.length ? page.path : 'README.md';

  return (
    <DocsPage toc={page.data.toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody>
        <Content components={defaultMdxComponents} />
      </DocsBody>
      <EditOnGitHub href={`${repository}/edit/main/docs/${file}`} />
    </DocsPage>
  );
}
