import { AppShell } from '@mantine/core';
import { Routes, Route } from 'react-router-dom';
import { State } from '../pages/state';
import { Movement } from '../pages/movement';
import { Trash } from '../pages/trash';
import { People } from '../pages/people';
import { Files } from '../pages/files';
import { Paper } from '../pages/paper';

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
