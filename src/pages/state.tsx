import { AppShell, Stack, Text } from '@mantine/core';

export const State = () => {
  return (
    <AppShell.Main>
      <Stack gap="xl">
        <Text size="xl" fw={700}>
          State Page
        </Text>
      </Stack>
    </AppShell.Main>
  );
};
