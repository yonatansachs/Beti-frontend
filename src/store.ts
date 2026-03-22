import { configureStore } from '@reduxjs/toolkit';
import { emptySliceApi } from './api/api';

export const store = configureStore({
  reducer: { [emptySliceApi.reducerPath]: emptySliceApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(emptySliceApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
