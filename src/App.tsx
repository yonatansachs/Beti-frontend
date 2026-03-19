import { AppShell } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { AppshellAside } from './layout/appshell.aside';
import { AppshellHeader } from './layout/appshell.header';
import { AppshellMain } from './layout/appshell.main';
import { AppshellNavbar } from './layout/appshell.navbar';

export const App = () => {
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
      aside={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
    >
      <AppshellHeader opened={opened} toggle={toggle} />

      <AppshellNavbar />

      <AppshellMain />

      <AppshellAside />
    </AppShell>
  );
};
