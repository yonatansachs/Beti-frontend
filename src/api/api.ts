import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const generatedApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL }),
  endpoints: () => ({}),
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: ['Movement', 'State', 'Trash', 'Paper', 'People', 'Files', 'Connection'],
});
