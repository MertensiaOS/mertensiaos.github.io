import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { repository } from './project';

export const layoutOptions: BaseLayoutProps = {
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
