import { createTheme, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Layout } from './layout.tsx';

const theme = createTheme({
  primaryColor: 'cyan',
  fontFamilyMonospace: 'JetBrains Mono, Courier New, monospace',
});

createRoot(document.getElementById('root')!).render(
  <MantineProvider theme={theme} defaultColorScheme="dark">
    <Layout />
  </MantineProvider>
);
