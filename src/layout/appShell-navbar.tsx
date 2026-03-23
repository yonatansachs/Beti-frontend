import { AppShell, NavLink } from '@mantine/core';
import { Link, useLocation } from 'react-router-dom';
import { ICON_SIZE, navData } from '../consts';

export const AppShellNavbar = () => {
  const location = useLocation();
  return (
    <AppShell.Navbar p="xs">
      {navData.map(({ To, Label, Icon }) => (
        <NavLink
          key={To}
          label={Label}
          leftSection={<Icon size={ICON_SIZE} />}
          component={Link}
          to={To}
          active={location.pathname === To}
        />
      ))}
    </AppShell.Navbar>
  );
};
