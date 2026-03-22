import { emptySliceApi as api } from './api';
const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    postConnectionConnect: build.mutation<
      PostConnectionConnectApiResponse,
      PostConnectionConnectApiArg
    >({
      query: (queryArg) => ({
        url: `/connection/connect`,
        method: 'POST',
        body: queryArg.connectionDetails,
      }),
    }),
    postConnectionDisconnect: build.mutation<
      PostConnectionDisconnectApiResponse,
      PostConnectionDisconnectApiArg
    >({
      query: () => ({ url: `/connection/disconnect`, method: 'POST' }),
    }),
    postConnectionSetConnectionDetails: build.mutation<
      PostConnectionSetConnectionDetailsApiResponse,
      PostConnectionSetConnectionDetailsApiArg
    >({
      query: (queryArg) => ({
        url: `/connection/setConnectionDetails`,
        method: 'POST',
        body: queryArg.connectionDetails,
      }),
    }),
    postCommands: build.mutation<PostCommandsApiResponse, PostCommandsApiArg>({
      query: (queryArg) => ({ url: `/commands`, method: 'POST', body: queryArg.commandRequest }),
    }),
    getConnectionStatus: build.query<GetConnectionStatusApiResponse, GetConnectionStatusApiArg>({
      query: () => ({ url: `/connection/status` }),
    }),
  }),
  overrideExisting: false,
});
export { injectedRtkApi as enhancedApi };
export type PostConnectionConnectApiResponse =
  /** status 200 Connected. Returns the resolved connection status. */ ConnectionStatus;
export type PostConnectionConnectApiArg = {
  connectionDetails: ConnectionDetails;
};
export type PostConnectionDisconnectApiResponse = unknown;
export type PostConnectionDisconnectApiArg = void;
export type PostConnectionSetConnectionDetailsApiResponse =
  /** status 200 OK — returns the new connection status. */ ConnectionStatus;
export type PostConnectionSetConnectionDetailsApiArg = {
  connectionDetails: ConnectionDetails;
};
export type PostCommandsApiResponse = unknown;
export type PostCommandsApiArg = {
  commandRequest: CommandRequest;
};
export type GetConnectionStatusApiResponse = /** status 200 connection status */ ConnectionStatus;
export type GetConnectionStatusApiArg = void;
export type ConnectionStatus = {
  host?: string;
  port?: number;
  isConnected?: boolean;
};
export type ConnectionDetails = {
  host?: string;
  port?: number;
};
export type MoveToPositionParams = {
  x: number;
  y: number;
};
export type MutePositionTelemetryParams = {
  mute: 0 | 1;
};
export type GetFileChunkParams = {
  fileName: string;
  offset: number;
  size: number;
};
export type DeleteFileParams = {
  fileName: string;
};
export type DebugSpawnPersonParams = {
  x: number;
  y: number;
};
export type DebugDropPaperParams = {
  x: number;
  y: number;
  type: 0 | 1 | 2;
  sizeKB: number;
  title: string;
};
export type DebugSetScanProgressParams = {
  paperId: number;
  progress: number;
};
export type DebugMovePersonParams = {
  personId: number;
  x: number;
  y: number;
};
export type DebugSetBatteryParams = {
  level: number;
};
export type DebugCreateFileParams = {
  name: string;
  content: string;
};
export type CommandRequest = {
  command:
    | 'GET_POS'
    | 'MOVE_UP'
    | 'MOVE_DOWN'
    | 'MOVE_LEFT'
    | 'MOVE_RIGHT'
    | 'MOVE_TO_POSITION'
    | 'MUTE_POSITION_TELEMETRY'
    | 'GET_BATTERY'
    | 'GET_STATE'
    | 'START_CLEAN'
    | 'STOP_CLEAN'
    | 'DOCK'
    | 'GET_TRASH_COUNT'
    | 'GET_TRASH_POS'
    | 'GET_PEOPLE_COUNT'
    | 'GET_PEOPLE_POS'
    | 'GET_PAPER_POS'
    | 'SCAN_PAPER'
    | 'GET_PAPER_INFO'
    | 'GET_PAPER_COUNT'
    | 'GET_FILES_INFO'
    | 'GET_FILE_CHUNK'
    | 'DELETE_FILE'
    | 'GET_FILE_INFO'
    | 'DEBUG_SPAWN_PERSON'
    | 'DEBUG_DROP_PAPER'
    | 'DEBUG_SET_SCAN_PROGRESS'
    | 'DEBUG_CLEAR_PAPERS'
    | 'DEBUG_MOVE_PERSON'
    | 'DEBUG_SET_BATTERY'
    | 'DEBUG_CLEAN_TRASH_AT'
    | 'DEBUG_SPAWN_TRASH'
    | 'DEBUG_SET_PERSON_LIFETIME'
    | 'DEBUG_SPAWN_PERSON_AT'
    | 'DEBUG_CLEAR_PEOPLE'
    | 'DEBUG_CLEAR_TRASH'
    | 'DEBUG_SET_MAD_THRESHOLD'
    | 'DEBUG_CREATE_FILE'
    | 'DEBUG_RESET_ROBOT';
  params:
    | ({
        command: 'MoveToPositionParams';
      } & MoveToPositionParams)
    | ({
        command: 'MutePositionTelemetryParams';
      } & MutePositionTelemetryParams)
    | ({
        command: 'GetFileChunkParams';
      } & GetFileChunkParams)
    | ({
        command: 'DeleteFileParams';
      } & DeleteFileParams)
    | ({
        command: 'DebugSpawnPersonParams';
      } & DebugSpawnPersonParams)
    | ({
        command: 'DebugDropPaperParams';
      } & DebugDropPaperParams)
    | ({
        command: 'DebugSetScanProgressParams';
      } & DebugSetScanProgressParams)
    | ({
        command: 'DebugMovePersonParams';
      } & DebugMovePersonParams)
    | ({
        command: 'DebugSetBatteryParams';
      } & DebugSetBatteryParams)
    | ({
        command: 'DebugCreateFileParams';
      } & DebugCreateFileParams);
};
export const {
  usePostConnectionConnectMutation,
  usePostConnectionDisconnectMutation,
  usePostConnectionSetConnectionDetailsMutation,
  usePostCommandsMutation,
  useGetConnectionStatusQuery,
} = injectedRtkApi;
