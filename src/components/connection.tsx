import {
  ActionIcon,
  Button,
  Group,
  Indicator,
  NumberInput,
  Popover,
  Stack,
  TextInput,
} from '@mantine/core';
import { IconSettings } from '@tabler/icons-react';
import React, { useState } from 'react';
import {
  useGetConnectionStatusQuery,
  usePostConnectionConnectMutation,
  usePostConnectionDisconnectMutation,
  usePostConnectionSetConnectionDetailsMutation,
} from '../api/generatedApi';
import { ICON_SIZE } from '../consts';

export const ConnectionButton: React.FC = () => {
  const { data: status, refetch } = useGetConnectionStatusQuery();
  const [connect, { isLoading: isConnecting }] = usePostConnectionConnectMutation();
  const [disconnect, { isLoading: isDisconnecting }] = usePostConnectionDisconnectMutation();
  const [setDetails] = usePostConnectionSetConnectionDetailsMutation();

  const [host, setHost] = useState(() => status?.host ?? 'host.docker.internal');
  const [port, setPort] = useState(() => status?.port ?? 3000);

  const isConnected = status?.isConnected;
  const isBusy = isConnecting || isDisconnecting;

  const handleToggle = async () => {
    try {
      if (isConnected) {
        await disconnect().unwrap();
      } else {
        await connect({ connectionDetails: { host, port } }).unwrap();
      }
      refetch();
    } catch (err) {
      console.log(status?.host, status?.port);
      console.error('Action failed:', err);
    }
  };

  const saveDetails = async () => {
    try {
      await setDetails({
        connectionDetails: { host, port },
      }).unwrap();
      refetch();
    } catch (err) {
      console.error('Failed to save connection details:', err);
    }
  };

  return (
    <Group gap="xs">
      <Indicator color={isConnected ? 'green' : 'gray'} processing={isBusy} size={9} withBorder>
        <Button
          onClick={handleToggle}
          loading={isBusy}
          variant={isConnected ? 'light' : 'filled'}
          color={isConnected ? 'red' : 'blue'}
          size="compact-xs"
          radius="xl"
        >
          {isConnected ? 'Disconnect' : 'Connect'}
        </Button>
      </Indicator>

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
            <NumberInput
              label="Port"
              size="xs"
              value={port}
              onChange={(val) => setPort(Number(val))}
            />
            <Button size="xs" onClick={saveDetails} fullWidth variant="outline">
              Update Config
            </Button>
          </Stack>
        </Popover.Dropdown>
      </Popover>
    </Group>
  );
};
