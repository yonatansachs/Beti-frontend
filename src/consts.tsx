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

export const navData: NavItem[] = [
  { Label: "Beti's state", To: '/betis-state', Icon: IconRobot, Component: <State /> },
  { Label: 'Movement', To: '/movement', Icon: IconCar, Component: <Movement /> },
  { Label: 'Trash', To: '/trash', Icon: IconTrash, Component: <Trash /> },
  { Label: 'People', To: '/people', Icon: IconUser, Component: <People /> },
  { Label: 'Paper', To: '/paper', Icon: IconSettings, Component: <Paper /> },
  { Label: 'Files', To: '/files', Icon: IconFile, Component: <Files /> },
];

export const ICON_SIZE = 18;
