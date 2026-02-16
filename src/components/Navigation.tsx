'use client';

import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import Link from 'next/link';

const navigation = [
  { name: 'Overview', href: '/' },
  { name: 'Components', href: '/components' },
  { name: 'Services', href: '/services' },
  { name: 'Dependencies', href: '/dependencies' },
  { name: 'Configuration', href: '/config' },
  { name: 'Monitoring', href: '/monitoring' },
  { name: 'Logs', href: '/logs' },
  { name: 'Performance', href: '/performance' },
  { name: 'Security', href: '/security' },
  { name: 'Settings', href: '/settings' },
];

export function Navigation() {
  return (
    <NavigationMenu.Root className="relative z-10 flex w-full justify-center">
      <NavigationMenu.List className="flex flex-row space-x-4 p-4">
        {navigation.map((item) => (
          <NavigationMenu.Item key={item.name}>
            <Link href={item.href} className="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
              {item.name}
            </Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}