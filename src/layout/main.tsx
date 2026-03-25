import { AppShell } from '@mantine/core';
import { Navigate, Route, Routes } from 'react-router-dom';
import { NAV_DATA } from '../consts';

export const AppShellMain = () => {
  return (
    <AppShell.Main>
      <Routes>
        {NAV_DATA.map(({ component: Component, to: To }) => {
          return <Route key={To} path={To} element={Component} />;
        })}
        <Route path="*" element={<Navigate to="/betis-state" replace />} />
      </Routes>
    </AppShell.Main>
  );
};
