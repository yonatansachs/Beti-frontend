import {
  AppShell,
  Badge,
  Burger,
  Button,
  Group,
  NavLink,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconRobot,
  IconTrash,
  IconFile,
  IconUser,
  IconCar,
  IconSettings,
  IconRefresh,
} from "@tabler/icons-react";

import { BatteryIndicator } from "./components/battery";
import { ControlButtons } from "./components/control";
import { useState } from "react";
import { StateManager } from "./components/state";

export function Demo() {
  const [opened, { toggle }] = useDisclosure();
  const [isConnected, setIsConnected] = useState(true);

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={{
        width: 240,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      aside={{ width: 300, breakpoint: "md" }}
    >
      <AppShell.Header px="md">
        <Group justify="space-between" h="100%">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
            <Text fw={800} size="lg" style={{ letterSpacing: "1px" }}>
              BETI
            </Text>
            <Badge variant="dot" color={isConnected ? "green" : "red"}>
              {isConnected ? "CONNECTED" : "DISCONNECTED"}
            </Badge>
            <Button>{isConnected ? "Disconnect" : "Connect"}</Button>
          </Group>

          <BatteryIndicator value={50} />
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="xs">
        <NavLink
          label="Beti's state"
          leftSection={<IconRobot size={18} />}
          active
        />
        <NavLink label="Movement" leftSection={<IconCar size={18} />} />
        <NavLink label="Trash" leftSection={<IconTrash size={18} />} />
        <NavLink label="People" leftSection={<IconUser size={18} />} />
        <NavLink label="Paper" leftSection={<IconSettings size={18} />} />
        <NavLink label="Files" leftSection={<IconFile size={18} />} />
      </AppShell.Navbar>

      <AppShell.Main>
        <Stack gap="xl">
          <Text size="xl" fw={700}>
            Primary Controls
          </Text>
          <ControlButtons />
          <StateManager />
          <Button
            size="xl"
            color="blue"
            leftSection={<IconRefresh size={24} />}
          >
            Get State
          </Button>
        </Stack>
      </AppShell.Main>

      <AppShell.Aside p="md">
        <Stack gap="md">
          <Text fw={700} size="sm" c="dimmed">
            Logs and Telemtries
          </Text>
        </Stack>
      </AppShell.Aside>
    </AppShell>
  );
}
