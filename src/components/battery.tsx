import { Group, RingProgress, Text } from "@mantine/core";

export const BatteryIndicator = ({ value }: { value: number }) => {
  const color = value < 20 ? "red" : value < 50 ? "yellow" : "green";
  return (
    <Group gap="xs">
      <Text size="s" fw={450}>
        {value}%
      </Text>
      <RingProgress size={50} thickness={5} sections={[{ value, color }]} />
    </Group>
  );
};
