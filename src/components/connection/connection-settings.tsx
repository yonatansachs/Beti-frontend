import React from 'react';
import { ActionIcon, Button, NumberInput, Popover, Stack, TextInput } from '@mantine/core';
import { IconSettings } from '@tabler/icons-react';
import { ICON_SIZE } from '../../consts';

interface ConnectionProps {
  host: string;
  setHost: (val: string) => void;
  port: number;
  setPort: (val: number) => void;
  onSave: () => void;
}

export const ConnectionSettings: React.FC<ConnectionProps> = ({
  host,
  setHost,
  port,
  setPort,
  onSave,
}) => (
  <Popover width={200} withArrow shadow="md">
    <Popover.Target>
      <ActionIcon variant="subtle" color="gray" size="sm" radius="xl">
        <IconSettings size={ICON_SIZE} />
      </ActionIcon>
    </Popover.Target>
    <Popover.Dropdown>
      <Stack gap="xs">
        <TextInput
          label="Host"
          size="xs"
          value={host}
          onChange={(e) => setHost(e.currentTarget.value)}
        />
        <NumberInput label="Port" size="xs" value={port} onChange={(val) => setPort(Number(val))} />
        <Button size="xs" onClick={onSave} fullWidth variant="outline">
          Update Config
        </Button>
      </Stack>
    </Popover.Dropdown>
  </Popover>
);
