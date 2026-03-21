import { AppShell } from '@mantine/core';
import { Route, Routes } from 'react-router-dom';
import { Files } from '../pages/files';
import { Movement } from '../pages/movement';
import { Paper } from '../pages/paper';
import { People } from '../pages/people';
import { State } from '../pages/state';
import { Trash } from '../pages/trash';

export const AppShellMain = () => {
  return (
    <AppShell.Main>
      <Routes>
        <Route path="/betis-state" element={<State />} />
        <Route path="/movement" element={<Movement />} />
        <Route path="/trash" element={<Trash />} />
        <Route path="/people" element={<People />} />
        <Route path="/paper" element={<Paper />} />
        <Route path="/files" element={<Files />} />
        <Route path="*" element={<State />} />
      </Routes>
    </AppShell.Main>
  );
};
