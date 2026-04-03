import { useState } from 'react';
import {
  useGetConnectionStatusQuery,
  usePostConnectionConnectMutation,
  usePostConnectionDisconnectMutation,
  usePostConnectionSetConnectionDetailsMutation,
} from '../../api/generatedApi';

export const useConnection = () => {
  const { data: status, refetch } = useGetConnectionStatusQuery();
  const [connect, { isLoading: isConnecting }] = usePostConnectionConnectMutation();
  const [disconnect, { isLoading: isDisconnecting }] = usePostConnectionDisconnectMutation();
  const [setDetails] = usePostConnectionSetConnectionDetailsMutation();
  const [statusMessage, setStatusMessage] = useState<{ text: string; color: string } | null>(null);

  const [host, setHost] = useState(() => status?.host ?? 'host.docker.internal');
  const [port, setPort] = useState(() => status?.port ?? 3000);

  const handleToggle = async () => {
    try {
      if (status?.isConnected) {
        await disconnect().unwrap();
        setStatusMessage({ text: 'Disconnected', color: 'gray' });
      } else {
        await connect({ connectionDetails: { host, port } }).unwrap();
        setStatusMessage({ text: `Connected to ${host}`, color: 'green' });
      }
      refetch();
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Connection Failed', color: 'red' });
    }
  };

  const saveDetails = async () => {
    try {
      await setDetails({ connectionDetails: { host, port } }).unwrap();
      setStatusMessage({ text: 'Config Updated', color: 'blue' });
      refetch();
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Update Failed', color: 'red' });
    }
  };

  return {
    host,
    setHost,
    port,
    setPort,
    isConnected: !!status?.isConnected,
    isBusy: isConnecting || isDisconnecting,
    handleToggle,
    saveDetails,
    statusMessage,
  };
};
