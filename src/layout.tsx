import { AppShell, Burger, Group, NavLink, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconCar,
  IconFile,
  IconRobot,
  IconSettings,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';

export function Layout() {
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
      aside={{ width: 300, breakpoint: 'md' }}
    >
      <AppShell.Header px="md">
        <Group justify="space-between" h="100%">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Text fw={800} size="lg" style={{ letterSpacing: '1px' }}>
              BETI
            </Text>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="xs">
        <NavLink label="Beti's state" leftSection={<IconRobot size={18} />} active />
        <NavLink label="Movement" leftSection={<IconCar size={18} />} />
        <NavLink label="Trash" leftSection={<IconTrash size={18} />} />
        <NavLink label="People" leftSection={<IconUser size={18} />} />
        <NavLink label="Paper" leftSection={<IconSettings size={18} />} />
        <NavLink label="Files" leftSection={<IconFile size={18} />} />
      </AppShell.Navbar>

      <AppShell.Main>
        <Stack gap="xl">
          <Text size="xl" fw={700}>
            Primary Controls
          </Text>
        </Stack>
      </AppShell.Main>

      <AppShell.Aside p="md">
        <Stack gap="md">
          <Text fw={700} size="sm" c="dimmed">
            Logs and Telemetries
          </Text>
        </Stack>
      </AppShell.Aside>
    </AppShell>
  );
}
