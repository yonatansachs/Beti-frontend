import type { Icon } from '@tabler/icons-react';
import type { ReactNode } from 'react';

export interface NavItem {
  Label: string;
  To: string;
  Icon: Icon;
  Component: ReactNode;
}
export interface PageLayoutProps {
  title: string;
  children?: ReactNode;
}
