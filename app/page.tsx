import {
  AppWindow,
  BookOpen,
  CircleHelp,
  CodeXml,
  Hammer,
  Globe,
  Layers,
  LockKeyhole,
  Monitor,
  TriangleAlert,
} from 'lucide-react';
import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { layoutOptions } from '@/lib/layout';
import { discord, requirements } from '@/content/project.json';
import { repository } from '@/lib/project';
import { source } from '@/lib/source';

const features = [
  {
    title: 'GNOME or KDE Plasma',
    detail: 'Both editions include Brave Origin. Install Flatpak apps from Flathub with Software on GNOME or Discover on Plasma.',
    icon: Monitor,
  },
  {
    title: 'An encrypted home for each user',
    detail: 'Your computer’s security chip (TPM) helps unlock the encrypted system disk at boot. Your account password unlocks your encrypted home at sign-in.',
    icon: LockKeyhole,
  },
  {
    title: 'bootc system updates',
    detail: 'By default, MertensiaOS checks daily for signed updates on unmetered connections. Open Mertensia System → OS Updates to manage downloads.',
    icon: Layers,
  },
];

const screenshots = [
  ['gnome', 'GNOME', 'The Activities overview with the Quiet Bloom wallpaper and app dock.'],
  ['launcher', 'KDE Plasma', 'The application launcher with Brave Origin, Dolphin and Discover.'],
  ['installer', 'Installer', 'The welcome screen shared by both desktop editions.'],
  ['system', 'Mertensia System', 'The OS Updates screen with a restart pending. This preview uses sample data.'],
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
    detail: 'Review app permissions, including warnings Discover may omit on Plasma.',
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
    <>
      <div className="development-notice">
        <p className="site-width">
          <TriangleAlert aria-hidden="true" size={18} />
          <span><strong>Development preview.</strong> <a href="#trying-title">Try it in a virtual machine</a> before installing on hardware.</span>
        </p>
      </div>
      <HomeLayout {...layoutOptions} className="landing">
        <section className="hero" aria-labelledby="hero-title">
          <div className="site-width hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Your files, <em>your password.</em></h1>
              <p className="hero-description">
                MertensiaOS is a Linux desktop that encrypts each user’s files separately.
                You choose when to restart for updates. If an update fails to boot,
                the system can automatically return to the previous version.
              </p>
              <div className="hero-actions">
                <Link href="/docs/" className="button button-primary">
                  <BookOpen aria-hidden="true" size={19} /> Read the docs
                </Link>
                <a href={repository} className="button button-outline">
                  <CodeXml aria-hidden="true" size={19} /> View source on GitHub
                </a>
              </div>
            </div>

            <figure className="system-diagram">
              <figcaption>How MertensiaOS is put together</figcaption>
              <ul role="list">
                <li>
                  <AppWindow aria-hidden="true" size={22} />
                  <strong>Apps</strong>
                  <span>Install Flatpaks from Flathub.</span>
                </li>
                <li>
                  <LockKeyhole aria-hidden="true" size={22} />
                  <strong>Personal files</strong>
                  <span>Each account has its own encrypted home.</span>
                </li>
                <li className="system-diagram-base">
                  <Layers aria-hidden="true" size={22} />
                  <strong>Read-only base system</strong>
                  <span>bootc prepares a signed update. You choose when to restart.</span>
                </li>
              </ul>
            </figure>
          </div>
        </section>

        <section className="site-width landing-section" aria-labelledby="features-title">
          <div className="section-heading">
            <h2 id="features-title">How MertensiaOS works</h2>
          </div>
          <div className="feature-grid">
            {features.map(({ title, detail, icon: Icon }) => (
              <article key={title} className="feature-card">
                <span className="card-icon"><Icon aria-hidden="true" size={23} /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <p className="foundation">
            MertensiaOS is an independent distribution built on the Fedora® 45 bootc image.
            It modifies selected packages and includes third-party software. Neither the Fedora Project
            nor Red Hat provides, supports or endorses MertensiaOS.
          </p>
        </section>

        <section className="site-width landing-section screenshots" aria-labelledby="screens-title">
          <div className="section-heading">
            <h2 id="screens-title">Inside the development builds</h2>
            <Link href="/docs/desktop/" className="text-link">Desktop guide</Link>
          </div>
          <div className="screen-grid">
            {screenshots.map(([file, title, description]) => (
              <figure key={file}>
                <a href={`/screenshots/${file}.png`} aria-label={`View full-size ${title} screenshot`}>
                  <img src={`/screenshots/${file}.png`} loading="lazy" alt={description} />
                </a>
                <figcaption><strong>{title}</strong> {description}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="site-width" aria-labelledby="trying-title">
          <div className="try-panel">
            <div>
              <h2 id="trying-title">Release status</h2>
              <p>
                MertensiaOS is in development. A signed OS update doesn’t always include a public installer.
                Check the <Link className="underline" href="/docs/installation/#prepare-the-installation-media">installation guide</Link> for help finding a project ISO, then{' '}
                <Link className="underline" href="/docs/releases/#verification">verify the signed checksums and ISO</Link> before writing it to USB.
              </p>
              <p>
                Build a development ISO to test the installer in a virtual machine with Secure Boot and a virtual TPM 2.0.
                Development builds use a local update source.
              </p>
              <p>
                Before installing on hardware, back up your files and choose a dedicated disk.{' '}
                <strong>The installer erases the entire selected disk.</strong> Save the root recovery key outside the live session.
              </p>
              <div className="try-actions">
                {building && (
                  <Link href={building.url} className="text-link">
                    <Hammer aria-hidden="true" size={18} /> Build a desktop ISO
                  </Link>
                )}
                {installation && <Link href={installation.url} className="text-link">Read the installation guide</Link>}
              </div>
            </div>
            <div className="requirements">
              <h3>Full installation requirements</h3>
              <dl>
                {requirements.map(([component, value]) => (
                  <div key={component}><dt>{component}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {availableGuides.length > 0 && (
          <section className="site-width landing-section" aria-labelledby="guide-title">
            <div className="section-heading">
              <h2 id="guide-title">Explore the docs</h2>
              <Link href="/docs/" className="text-link">All documentation</Link>
            </div>
            <div className="guide-grid">
              {availableGuides.map(({ url, title, detail, icon: Icon }) => (
                <Link key={url} href={url} className="guide-card">
                  <span className="card-icon"><Icon aria-hidden="true" size={20} /></span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <footer className="site-footer">
          <div className="site-width footer-inner">
            <Link href="/" className="brand">
              <span className="bloom-mark" aria-hidden="true" />MertensiaOS
            </Link>
            <nav aria-label="Project links">
              {discord && <a href={discord}>Discord</a>}
              <a href={`${repository}/blob/main/SUPPORT.md`}>Support</a>
              <a href={`${repository}/blob/main/SECURITY.md`}>Security policy</a>
              <a href={`${repository}/blob/main/LICENSE`}>License</a>
              <a href={`${repository}/blob/main/THIRD_PARTY.md`}>Third-party notices</a>
              <a href={`${repository}/issues`}>Report an issue</a>
              <a href={`${repository}/blob/main/CONTRIBUTING.md`}>Contribute</a>
            </nav>
            <small>Fedora is a registered trademark of Red Hat, Inc., or its subsidiaries in the United States and other countries.</small>
          </div>
        </footer>
      </HomeLayout>
    </>
  );
}
