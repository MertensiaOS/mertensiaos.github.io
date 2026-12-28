import {
  ArrowRight, BookOpen, ChevronRight, CircleHelp, CodeXml, Globe, Hammer,
  Layers, LockKeyhole, Monitor, RefreshCw, ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { Screenshots } from '@/components/screenshots';
import { SiteHeader } from '@/components/site-header';
import { discord, requirements } from '@/content/project.json';
import { repository } from '@/lib/project';
import { source } from '@/lib/source';
import '@fontsource/newsreader/latin-500-italic.css';
import './home.css';

const features = [
  {
    title: 'Private by default',
    detail: 'Your password unlocks your home folder. Each account’s files are encrypted separately.',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable updates',
    detail: 'You choose when to restart for signed updates. If a boot fails, the system can roll back.',
    icon: RefreshCw,
  },
  {
    title: 'Your choice of desktop',
    detail: 'Choose GNOME or KDE Plasma. Both include Brave Origin and support apps from Flathub.',
    icon: Monitor,
  },
];

const guides = [
  {
    slug: 'brave',
    title: 'Brave Origin',
    detail: 'See how the default browser is configured and updated.',
    icon: Globe,
  },
  {
    slug: 'updates',
    title: 'System and app updates',
    detail: 'Manage updates and review Flatpak permissions.',
    icon: Layers,
  },
  {
    slug: 'recovery',
    title: 'Recovery and backups',
    detail: 'Store your recovery key and back up your personal files.',
    icon: CircleHelp,
  },
  {
    slug: 'boot-health',
    title: 'Automatic recovery',
    detail: 'Learn when Greenboot can restore the previous system after a failed boot.',
    icon: Monitor,
  },
  {
    slug: 'accounts',
    title: 'Accounts and passwords',
    detail: 'Add users and change the passwords that unlock their encrypted homes.',
    icon: LockKeyhole,
  },
  {
    slug: 'architecture',
    title: 'Project architecture',
    detail: 'Explore the system images, services and source layout.',
    icon: CodeXml,
  },
];

export default function Home() {
  const availableGuides = guides.flatMap((guide) => {
    const page = source.getPage([guide.slug]);
    return page ? [{ ...guide, url: page.url }] : [];
  });
  const installation = source.getPage(['installation']);
  const building = source.getPage(['building']);

  return (
    <div className="landing">
      <SiteHeader />
      <main>
        <section className="hero" id="overview" aria-labelledby="hero-title">
          <div className="site-width">
            <a href="#get-started" className="preview-link">
              Development preview <ChevronRight aria-hidden="true" size={15} />
            </a>
            <h1 id="hero-title">Linux in <em>full bloom.</em></h1>
            <p>
              MertensiaOS is an immutable Linux desktop with built-in encryption,
              automatic rollback, and your choice of GNOME or KDE Plasma.
            </p>
            <div className="actions">
              <a className="button primary" href="#get-started">
                Get started <ArrowRight aria-hidden="true" size={19} />
              </a>
              <Link className="button secondary" href="/docs/">
                <BookOpen aria-hidden="true" size={19} /> Read the docs
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="site-width features" aria-label="Features">
          {features.map(({ title, detail, icon: Icon }) => (
            <article key={title}>
              <span className="feature-icon"><Icon aria-hidden="true" size={27} /></span>
              <div>
                <h2>{title}</h2>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="screens" id="screenshots" aria-labelledby="screens-title">
          <div className="site-width section">
            <h2 id="screens-title">Inside MertensiaOS</h2>
            <Screenshots />
            <Link href="/docs/desktop/" className="text-link">
              Explore the desktop guide <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="site-width section getting-started" id="get-started" aria-labelledby="trying-title">
          <div>
            <h2 id="trying-title">Try MertensiaOS</h2>
            <p>
              MertensiaOS is in development. Try it in a virtual machine with Secure Boot and a virtual TPM 2.0 first.
              You can build a development ISO that uses a local update source.
            </p>
            <p>
              Public installers are released separately from OS updates. Check the{' '}
              <Link href="/docs/installation/#prepare-the-installation-media">installation guide</Link> for availability and{' '}
              <Link href="/docs/releases/#verification">verify the ISO and signed checksums</Link> before writing to USB.
            </p>
            <p>
              <strong>The installer erases the entire selected disk.</strong> Back up your files, use a dedicated disk,
              and save the root recovery key outside the live session.
            </p>
            <div className="actions">
              {installation && <Link href={installation.url} className="button primary">
                Installation guide <ArrowRight aria-hidden="true" size={18} />
              </Link>}
              {building && <Link href={building.url} className="button secondary">
                <Hammer aria-hidden="true" size={17} /> Build an ISO
              </Link>}
            </div>
          </div>
          <div className="requirements">
            <h3>System requirements</h3>
            <dl>
              {requirements.map(([component, value]) => (
                <div key={component}><dt>{component}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {availableGuides.length > 0 && (
          <section className="site-width section guides" id="guides" aria-labelledby="guide-title">
            <div className="section-heading">
              <h2 id="guide-title">Explore the docs</h2>
              <Link href="/docs/" className="text-link">All documentation <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="guide-grid">
              {availableGuides.map(({ url, title, detail, icon: Icon }) => (
                <Link key={url} href={url}>
                  <Icon aria-hidden="true" size={22} />
                  <div><h3>{title}</h3><p>{detail}</p></div>
                  <ChevronRight aria-hidden="true" size={18} />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <div className="site-width footer-inner">
          <Link href="/" className="brand">
            <span className="bloom-mark" aria-hidden="true" />MertensiaOS
          </Link>
          <nav aria-label="Project links">
            <a href={repository}>GitHub</a>
            {discord && <a href={discord}>Discord</a>}
            <a href={`${repository}/blob/main/SUPPORT.md`}>Support</a>
            <a href={`${repository}/blob/main/SECURITY.md`}>Security policy</a>
            <a href={`${repository}/blob/main/LICENSE`}>License</a>
            <a href={`${repository}/blob/main/THIRD_PARTY.md`}>Third-party notices</a>
            <a href={`${repository}/issues`}>Report an issue</a>
            <a href={`${repository}/blob/main/CONTRIBUTING.md`}>Contribute</a>
          </nav>
          <small>
            MertensiaOS is an independent distribution built on the Fedora® 45 bootc image.
            It modifies selected packages and includes third-party software. Neither the Fedora Project
            nor Red Hat provides, supports or endorses MertensiaOS.{' '}
            Fedora is a registered trademark of Red Hat, Inc., or its subsidiaries in the United States and other countries.
          </small>
        </div>
      </footer>
    </div>
  );
}
