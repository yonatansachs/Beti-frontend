import { AppShell, Stack, Text } from '@mantine/core';
import type { ReactNode } from 'react';

export interface PageLayoutProps {
  title: string;
  children?: ReactNode;
}
export const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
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
