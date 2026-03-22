import { Button, Group, Text } from '@mantine/core';
import { usePostConnectionConnectMutation } from '../api/generatedApi';

export const TestConnect = () => {
  const [trigger, { isLoading, isError, isSuccess }] = usePostConnectionConnectMutation();

  const handleTestConnect = async () => {
    const payload = {
      connectionDetails: {
        host: 'host.docker.internal',
        port: 3000,
      },
    };
    try {
      const response = await trigger(payload).unwrap();
      console.log(response);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Group p="md">
      <Button loading={isLoading} onClick={handleTestConnect} color={isError ? 'red' : 'blue'}>
        Test POST/connect
      </Button>

      {isSuccess && (
        <Text c="green" size="sm">
          Successfully connected
        </Text>
      )}
      {isError && (
        <Text c="red" size="sm">
          Failed to connect
        </Text>
      )}
    </Group>
  );
};
