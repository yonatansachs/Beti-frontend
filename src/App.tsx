import { AppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { AppShellAside } from './layout/appShell-aside';
import { AppShellHeader } from './layout/appShell-header';
import { AppShellMain } from './layout/appShell-main';
import { AppShellNavbar } from './layout/appShell-navbar';

export const App: React.FC = () => {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      aside={{ width: 300, breakpoint: 'md', collapsed: { desktop: false, mobile: true } }}
    >
      <AppShellHeader opened={opened} toggle={toggle} />

      <AppShellNavbar />

      <AppShellMain />

      <AppShellAside />
    </AppShell>
  );
};
