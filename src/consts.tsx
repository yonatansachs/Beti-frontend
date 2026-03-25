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
    icon: () => <IconRobot size={18} />,
    component: <State />,
  },
  {
    label: 'Movement',
    to: '/movement',
    icon: () => <IconCar size={18} />,
    component: <Movement />,
  },
  { label: 'Trash', to: '/trash', icon: () => <IconTrash size={18} />, component: <Trash /> },
  { label: 'People', to: '/people', icon: () => <IconUser size={18} />, component: <People /> },
  { label: 'Paper', to: '/paper', icon: () => <IconSettings size={18} />, component: <Paper /> },
  { label: 'Files', to: '/files', icon: () => <IconFile size={18} />, component: <Files /> },
];

export const ICON_SIZE = 18;
