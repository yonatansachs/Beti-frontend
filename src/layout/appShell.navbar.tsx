import { AppShell, NavLink } from '@mantine/core';
import {
  IconCar,
  IconFile,
  IconRobot,
  IconSettings,
  IconTrash,
  IconUser,
} from '@tabler/icons-react';
import { Link, useLocation } from 'react-router-dom';

const navData = [
  { label: "Beti's state", to: '/betis-state', icon: IconRobot },
  { label: 'Movement', to: '/movement', icon: IconCar },
  { label: 'Trash', to: '/trash', icon: IconTrash },
  { label: 'People', to: '/people', icon: IconUser },
  { label: 'Paper', to: '/paper', icon: IconSettings },
  { label: 'Files', to: '/files', icon: IconFile },
];

export const AppShellNavbar = () => {
  const location = useLocation();
  return (
    <AppShell.Navbar p="xs">
      {navData.map((item) => (
        <NavLink
          key={item.to}
          label={item.label}
          leftSection={<item.icon size={18} />}
          component={Link}
          to={item.to}
          active={location.pathname === item.to}
        />
      ))}
    </AppShell.Navbar>
  );
};
