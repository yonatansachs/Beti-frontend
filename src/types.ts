import type { ReactNode } from 'react';

export interface NavItem {
  label: string;
  to: string;
  navIcon: ReactNode;
  component: ReactNode;
}
