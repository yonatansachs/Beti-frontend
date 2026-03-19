import { AppShell, NavLink } from '@mantine/core';
import {
  IconRobot,
  IconCar,
  IconTrash,
  IconUser,
  IconSettings,
  IconFile,
} from '@tabler/icons-react';
import { Link, useLocation } from 'react-router-dom';

export const AppshellNavbar = () => {
  const location = useLocation();
  return (
    <AppShell.Navbar p="xs">
      <NavLink
        label="Beti's state"
        leftSection={<IconRobot size={18} />}
        component={Link}
        to="/betis-state"
        active={location.pathname === '/betis-state'}
      />
      <NavLink
        label="Movement"
        leftSection={<IconCar size={18} />}
        component={Link}
        to="/movement"
        active={location.pathname === '/movement'}
      />
      <NavLink
        label="Trash"
        leftSection={<IconTrash size={18} />}
        component={Link}
        to="/trash"
        active={location.pathname === '/trash'}
      />
      <NavLink
        label="People"
        leftSection={<IconUser size={18} />}
        component={Link}
        to="/people"
        active={location.pathname === '/people'}
      />
      <NavLink
        label="Paper"
        leftSection={<IconSettings size={18} />}
        component={Link}
        to="/paper"
        active={location.pathname === '/paper'}
      />
      <NavLink
        label="Files"
        leftSection={<IconFile size={18} />}
        component={Link}
        to="/files"
        active={location.pathname === '/files'}
      />
    </AppShell.Navbar>
  );
};
