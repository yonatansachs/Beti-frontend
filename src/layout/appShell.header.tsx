import { AppShell, Burger, Group, Text } from '@mantine/core';

interface AppShellHeaderProps {
  opened: boolean;
  toggle: () => void;
}

export const AppShellHeader = ({ opened, toggle }: AppShellHeaderProps) => {
  return (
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
  );
};
