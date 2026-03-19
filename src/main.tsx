import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
import { createRoot } from "react-dom/client";
import { Demo } from "./firstPage.tsx";
import "./index.css";

const theme = createTheme({
  primaryColor: "cyan",
  fontFamilyMonospace: "JetBrains Mono, Courier New, monospace",
});

createRoot(document.getElementById("root")!).render(
  <MantineProvider theme={theme} defaultColorScheme="dark">
    <Demo />
  </MantineProvider>,
);
