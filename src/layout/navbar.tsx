import { AppShell, NavLink } from '@mantine/core';
import { Link, useLocation } from 'react-router-dom';
import { NAV_DATA } from '../consts';

export const AppShellNavbar = () => {
  const location = useLocation();
  return (
    <AppShell.Navbar p="xs">
      {NAV_DATA.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          label={label}
          leftSection={<Icon />}
          component={Link}
          to={to}
          active={location.pathname === to}
        />
      ))}
    </AppShell.Navbar>
  );
};
