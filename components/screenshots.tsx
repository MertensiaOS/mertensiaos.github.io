'use client';

import { ArrowUpRight, Expand, X } from 'lucide-react';
import { useRef, useState } from 'react';

const screens = [
  ['gnome', 'GNOME', 'The Activities overview with the Quiet Bloom wallpaper and app dock.'],
  ['launcher', 'KDE Plasma', 'The application launcher with Brave Origin, Dolphin and Discover.'],
  ['installer', 'Installer', 'The welcome screen shared by both desktop editions.'],
  ['system', 'Mertensia System', 'OS Updates with a restart pending. This preview uses sample data.'],
];

export function Screenshots() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, title, description] = screens[selected];
  const src = `/screenshots/${file}.png`;

  return (
    <div className="gallery">
      <div className="gallery-options" role="group" aria-label="Choose a screenshot">
        {screens.map(([id, label], index) => (
          <button key={id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            {label}
          </button>
        ))}
      </div>
      <figure aria-live="polite">
        <button type="button" className="screenshot" aria-label={`Enlarge ${title} screenshot`}
          onClick={() => dialog.current?.showModal()}>
          <img src={src} alt={title} loading="lazy" />
          <span><Expand size={18} /></span>
        </button>
        <figcaption>{description}</figcaption>
      </figure>
      <dialog ref={dialog} aria-label={title} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <img src={src} alt={description} loading="lazy" />
        <a href={src} aria-label={`View original ${title} screenshot`} title="View original"><ArrowUpRight /></a>
        <button type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X /></button>
      </dialog>
    </div>
  );
}
