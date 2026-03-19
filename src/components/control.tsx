import { Button, Group, Text } from "@mantine/core";
import { IconPlayerPlay, IconPlayerStop } from "@tabler/icons-react";

export const ControlButtons = () => {
  return (
    <Group grow>
      <Button size="xl" color="teal" leftSection={<IconPlayerPlay size={24} />}>
        Start Clean
      </Button>
      <Button size="xl" color="red" leftSection={<IconPlayerStop size={24} />}>
        Stop Clean
      </Button>
    </Group>
  );
};
