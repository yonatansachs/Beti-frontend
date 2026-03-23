import { AppShell } from '@mantine/core';
import { Navigate, Route, Routes } from 'react-router-dom';
import { navData } from '../consts';

export const AppShellMain = () => {
  return (
    <AppShell.Main>
      <Routes>
        {navData.map(({ Component, To }) => {
          return <Route key={To} path={To} element={Component} />;
        })}
        <Route path="*" element={<Navigate to="/betis-state" replace />} />
      </Routes>
    </AppShell.Main>
  );
};
