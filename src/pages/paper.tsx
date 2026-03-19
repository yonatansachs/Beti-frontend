import { AppShell, Stack, Text } from '@mantine/core';

export const Paper = () => {
  return (
    <AppShell.Main>
      <Stack gap="xl">
        <Text size="xl" fw={700}>
          Paper Page
        </Text>
      </Stack>
    </AppShell.Main>
  );
};
