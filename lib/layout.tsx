import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { ThemeToggle } from '@/components/theme-toggle';
import { repository } from './project';

export const layoutOptions: BaseLayoutProps = {
  slots: { themeSwitch: ThemeToggle },
  nav: {
    title: (
      <span className="brand">
        <span className="bloom-mark" aria-hidden="true" />
        MertensiaOS
      </span>
    ),
  },
  githubUrl: repository,
  links: [
    { text: 'Documentation', url: '/docs/', active: 'nested-url' },
  ],
};
