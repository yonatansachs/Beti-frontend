import type { FC, ReactNode } from 'react';

export interface NavItem {
  label: string;
  to: string;
  icon: FC;
  component: ReactNode;
}

export interface PageLayoutProps {
  title: string;
  children?: ReactNode;
}
