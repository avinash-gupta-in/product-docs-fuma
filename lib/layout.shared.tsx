import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';
import Image from 'next/image';
import logoDay from '@/public/images/logo.svg';
import logoNight from '@/public/images/logo-night.svg';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: (
        <>
          <Image
            src={logoDay}
            alt="My App Logo"
            className="h-[128px] w-auto block dark:hidden"
            priority
          />

          <Image
            src={logoNight}
            alt="My App Logo"
            className="h-[128px] w-auto hidden dark:block"
            priority
          />
        </>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
