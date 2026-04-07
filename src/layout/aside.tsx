import { AppShell, Text, Badge, Group, Stack, ScrollArea, Divider, Code } from '@mantine/core';
import { useEffect, useState } from 'react';

// Define the shape based on your Swagger screenshot
interface TelemetryPayload {
  [key: string]: any; // Replace with specific keys like speed: number if you know them
}

export const AppShellAside = () => {
  const [telemetry, setTelemetry] = useState<TelemetryPayload | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // 1. Connection Setup (Use the exact URL from your Swagger Network Tab)
    const socket = new WebSocket('ws://localhost:3002/ws');

    socket.onopen = () => {
      setConnected(true);
      addLog('System: Connected to telemetry stream');
      const startMessage = JSON.stringify({
      type: 'SUBSCRIBE' 
  });
  socket.send(startMessage);
    };

    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        
        if (msg.type === 'WsTelemetryMessage') {
          setTelemetry(msg.payload);
          addLog(`Data: ${JSON.stringify(msg.payload).slice(0, 40)}...`);
        } else if (msg.type === 'WsConnectionMessage') {
          addLog(`Status: ${msg.payload.status}`);
        }
      } catch (err) {
        addLog('Error: Failed to parse incoming message');
      }
    };

    socket.onclose = () => {
      setConnected(false);
      addLog('System: Disconnected');
    };

    const addLog = (text: string) => {
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [`[${timestamp}] ${text}`, ...prev].slice(0, 50)); // Keep last 50 logs
    };

    return () => socket.close();
  }, []);

  return (
    <AppShell.Aside p="md">
      <Stack h="100%">
        <Group justify="space-between">
          <Text fw={700} size="sm">System Monitor</Text>
          <Badge color={connected ? 'green' : 'red'} size="xs" variant="filled">
            {connected ? 'Online' : 'Offline'}
          </Badge>
        </Group>

        <Divider label="Latest Telemetry" labelPosition="center" />
        
        {telemetry ? (
          <Code block color="blue.1" c="blue.9" style={{ fontSize: '11px' }}>
            {JSON.stringify(telemetry, null, 2)}
          </Code>
        ) : (
          <Text size="xs" c="dimmed" ta="center">No data received yet</Text>
        )}

        <Divider label="Event Logs" labelPosition="center" />

        <ScrollArea h={400} type="always" offsetScrollbars>
          <Stack gap={4}>
            {logs.map((log, index) => (
              <Text key={index} size="xs" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {log}
              </Text>
            ))}
          </Stack>
        </ScrollArea>
      </Stack>
    </AppShell.Aside>
  );
};