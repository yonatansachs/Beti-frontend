import {
  IconCar,
  IconFile,
  IconRobot,
  IconSettings,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { Files } from './pages/files';
import { Movement } from './pages/movement';
import { People } from './pages/people';
import { State } from './pages/state';
import { Trash } from './pages/trash';
import { Paper } from './pages/paper';
import type { NavItem } from './types';

export const NAV_DATA: NavItem[] = [
  {
    label: "Beti's state",
    to: '/betis-state',
    icon: () => <IconRobot size={ICON_SIZE} />,
    component: <State />,
  },
  {
    label: 'Movement',
    to: '/movement',
    icon: () => <IconCar size={ICON_SIZE} />,
    component: <Movement />,
  },
  {
    label: 'Trash',
    to: '/trash',
    icon: () => <IconTrash size={ICON_SIZE} />,
    component: <Trash />,
  },
  {
    label: 'People',
    to: '/people',
    icon: () => <IconUser size={ICON_SIZE} />,
    component: <People />,
  },
  {
    label: 'Paper',
    to: '/paper',
    icon: () => <IconSettings size={ICON_SIZE} />,
    component: <Paper />,
  },
  { label: 'Files', to: '/files', icon: () => <IconFile size={ICON_SIZE} />, component: <Files /> },
];

export const ICON_SIZE = 18;
