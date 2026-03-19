import { AppShell, Stack, Text } from '@mantine/core';

export const People = () => {
  return (
    <AppShell.Main>
      <Stack gap="xl">
        <Text size="xl" fw={700}>
          People Page
        </Text>
      </Stack>
    </AppShell.Main>
  );
};
