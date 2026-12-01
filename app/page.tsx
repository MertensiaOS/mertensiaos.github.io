import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  LayoutGrid,
  LifeBuoy,
  RefreshCw,
} from 'lucide-react';
import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { layoutOptions } from '@/lib/layout';
import { discord, repository } from '@/lib/project';
import { source } from '@/lib/source';

const guides = [
  {
    slug: 'installation',
    title: 'Install MertensiaOS',
    detail: 'Check your hardware, boot the installer and set up your encrypted home.',
    icon: Download,
  },
  {
    slug: 'desktop',
    title: 'Use the desktop',
    detail: 'Find and install apps, set your default browser and change your wallpaper.',
    icon: LayoutGrid,
  },
  {
    slug: 'updates',
    title: 'Updates',
    detail: 'Update your system and apps, review permissions and choose when to restart.',
    icon: RefreshCw,
  },
  {
    slug: 'recovery',
    title: 'Recovery & backups',
    detail: 'Use your root recovery key and protect your personal files.',
    icon: LifeBuoy,
  },
];

export default function Home() {
  const availableGuides = guides.flatMap((guide) => {
    const page = source.getPage([guide.slug]);
    return page ? [{ ...guide, url: page.url }] : [];
  });

  return (
    <HomeLayout {...layoutOptions} className="landing">
      <section className="site-width hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="status-pill"><span aria-hidden="true" />In active development</p>
          <h1 id="hero-title">A Fedora desktop built to recover.</h1>
          <p className="hero-description">
            MertensiaOS brings GNOME, encrypted homes and automatic boot recovery
            together in an open-source desktop.
          </p>
          <div className="hero-actions">
            <Link href="/docs/" className="button button-primary">
              <BookOpen aria-hidden="true" size={17} /> Get started
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <a href={repository} className="button button-outline">
              View on GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <figure className="wallpaper-frame">
          <div className="wallpaper" role="img" aria-label="Violet flower on a deep plum background" />
          <figcaption>
            <span className="wallpaper-name">
              <span className="bloom-mark" aria-hidden="true" />
              Quiet Bloom
            </span>
            <span>Default wallpaper</span>
          </figcaption>
        </figure>
      </section>

      <section className="guide-section" aria-labelledby="guide-title">
        <div className="site-width guide-inner">
          <div className="section-heading">
            <h2 id="guide-title">Explore the docs</h2>
            <Link href="/docs/" className="text-link">
              All documentation <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="guide-grid">
            {availableGuides.map(({ url, title, detail, icon: Icon }) => (
              <Link key={url} href={url} className="guide-card">
                <div className="card-top" aria-hidden="true">
                  <span className="card-icon"><Icon size={20} /></span>
                  <ArrowRight size={18} className="card-arrow" />
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-width site-footer">
        <Link href="/" className="brand">
          <span className="bloom-mark" aria-hidden="true" />
          MertensiaOS
        </Link>
        <nav aria-label="Project links">
          <a href={discord}>Discord</a>
          <a href={`${repository}/issues`}>Report an issue</a>
          <a href={`${repository}/blob/main/CONTRIBUTING.md`}>Contribute</a>
        </nav>
      </footer>
    </HomeLayout>
  );
}
