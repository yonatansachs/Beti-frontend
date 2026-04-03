import React from 'react';
import { Badge, Button, Group, Indicator } from '@mantine/core';
import { useConnection } from './useConnection';
import { ConnectionSettings } from './connection-settings';

export const ConnectionButton: React.FC = () => {
  const {
    isConnected,
    isBusy,
    handleToggle,
    host,
    setHost,
    port,
    setPort,
    saveDetails,
    statusMessage,
  } = useConnection();

  return (
    <Group gap="md">
      {' '}
      {}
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

        <ConnectionSettings
          host={host}
          setHost={setHost}
          port={port}
          setPort={setPort}
          onSave={saveDetails}
        />

        {statusMessage && (
          <Badge variant="dot" color={statusMessage.color} size="sm" radius="sm">
            {statusMessage.text}
          </Badge>
        )}
      </Group>
    </Group>
  );
};
