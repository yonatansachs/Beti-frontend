import { AppShell, Stack, Text } from '@mantine/core';

export const Trash = () => {
  return (
    <AppShell.Main>
      <Stack gap="xl">
        <Text size="xl" fw={700}>
          Trash Page
        </Text>
      </Stack>
    </AppShell.Main>
  );
};
