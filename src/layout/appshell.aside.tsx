import { AppShell, Stack, Text } from '@mantine/core';

export const AppshellAside = () => {
  return (
    <AppShell.Aside p="md">
      <Stack gap="md">
        <Text fw={700} size="sm" c="dimmed">
          Logs and Telemetries
        </Text>
      </Stack>
    </AppShell.Aside>
  );
};
