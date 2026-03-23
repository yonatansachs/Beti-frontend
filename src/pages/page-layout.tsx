import { AppShell, Stack, Text } from '@mantine/core';
import type { PageLayoutProps } from '../types';

export const PageLayout = ({ title, children }: PageLayoutProps) => {
  return (
    <AppShell.Main p="md">
      <Stack gap="md">
        <Text fw={700} size="xl">
          {title}
        </Text>
        {children}
      </Stack>
    </AppShell.Main>
  );
};
