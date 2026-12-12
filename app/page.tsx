import {
  AppWindow,
  BookOpen,
  CircleHelp,
  CodeXml,
  Download,
  Globe,
  Layers,
  LockKeyhole,
  Monitor,
  TriangleAlert,
} from 'lucide-react';
import Link from 'next/link';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { layoutOptions } from '@/lib/layout';
import { discord, repository } from '@/lib/project';
import { source } from '@/lib/source';

const features = [
  {
    title: 'GNOME or KDE Plasma',
    detail: 'Both desktops include Brave Origin. Install Flathub apps and review new permissions in Discover on Plasma or Software on GNOME.',
    icon: Monitor,
  },
  {
    title: 'An encrypted home for each user',
    detail: 'Your computer’s security chip (TPM) helps unlock the encrypted system disk at boot. Your account password unlocks your encrypted home at sign-in.',
    icon: LockKeyhole,
  },
  {
    title: 'bootc system updates',
    detail: 'MertensiaOS can download a signed system image in the background and prepare it for your next boot. You choose when to restart.',
    icon: Layers,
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
    detail: 'Manage downloads, app permissions and restarts.',
    icon: Layers,
  },
  {
    slug: 'recovery',
    title: 'Recovery and backups',
    detail: 'Store your recovery key and back up your personal files.',
    icon: CircleHelp,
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
              <h1 id="hero-title">An immutable <em>Linux desktop.</em></h1>
              <p className="hero-description">
                MertensiaOS brings GNOME and KDE Plasma to a shared bootc base. The
                read-only base updates as a single system image when you restart.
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
                  <span>bootc stages a signed image for your next restart.</span>
                </li>
              </ul>
            </figure>
          </div>
        </section>

        <section className="site-width landing-section" aria-labelledby="features-title">
          <div className="section-heading">
            <h2 id="features-title">What comes with MertensiaOS</h2>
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
        </section>

        <section className="site-width" aria-labelledby="trying-title">
          <div className="try-panel">
            <div>
              <h2 id="trying-title">Try MertensiaOS</h2>
              <p>
                Build a GNOME or KDE Plasma development ISO to try in a virtual machine. Both use the same installer and first-boot setup.
                For a full installation, use a dedicated disk. The installer erases the entire disk you select.
              </p>
              <div className="try-actions">
                {building && (
                  <Link href={building.url} className="text-link">
                    <Download aria-hidden="true" size={18} /> Build a desktop ISO
                  </Link>
                )}
                {installation && <Link href={installation.url} className="text-link">Read the installation guide</Link>}
              </div>
            </div>
            <div className="requirements">
              <h3>Full installation requirements</h3>
              <dl>
                <div><dt>Computer</dt><dd>x86-64 with UEFI, Secure Boot and TPM 2.0</dd></div>
                <div><dt>Memory</dt><dd>3 GiB minimum, 4 GiB recommended</dd></div>
                <div><dt>Disk</dt><dd>24 GiB minimum</dd></div>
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
              <a href={discord}>Discord</a>
              <a href={`${repository}/issues`}>Report an issue</a>
              <a href={`${repository}/blob/main/CONTRIBUTING.md`}>Contribute</a>
            </nav>
          </div>
        </footer>
      </HomeLayout>
    </>
  );
}
