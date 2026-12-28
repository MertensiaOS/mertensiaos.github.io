'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { resolveLinkItems } from 'fumadocs-ui/layouts/shared';
import { Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { repository } from '@/lib/project';
import { ThemeToggle } from './theme-toggle';

const sections = [
  ['overview', 'Overview'],
  ['features', 'Features'],
  ['screenshots', 'Screenshots'],
  ['get-started', 'Get started'],
];
const [github] = resolveLinkItems({ githubUrl: repository });

export function SiteHeader() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('overview');
  const { setOpenSearch } = useSearchContext();
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const elements = sections.map(([id]) => document.getElementById(id)!);
    function updateSection() {
      const current = elements.filter((element) => element.getBoundingClientRect().top <= 100);
      setActive(current.at(-1)?.id ?? 'overview');
    }
    updateSection();
    window.addEventListener('scroll', updateSection);
    return () => window.removeEventListener('scroll', updateSection);
  }, []);

  return (
    <header className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && expanded) {
          setExpanded(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="site-width header-inner">
        <a href="#overview" className="brand" onClick={() => setExpanded(false)}>
          <span className="bloom-mark" aria-hidden="true" />MertensiaOS
        </a>
        <div className="header-actions">
          <button type="button" aria-label="Search documentation" title="Search documentation (Ctrl K)"
            onClick={() => { setExpanded(false); setOpenSearch(true); }}>
            <Search size={20} />
          </button>
          <a href={repository} aria-label="MertensiaOS on GitHub" title="GitHub">
            {github.type === 'icon' && github.icon}
          </a>
          <ThemeToggle />
          <button ref={menu} type="button" className="menu-toggle" aria-label="Navigation"
            aria-controls="main-nav" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" aria-label="Main" data-open={expanded} onClick={() => setExpanded(false)}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
          <Link href="/docs/">Docs</Link>
        </nav>
      </div>
    </header>
  );
}
