import { configureStore } from '@reduxjs/toolkit';
import { generatedApi } from './api/api';

export const store = configureStore({
  reducer: { [generatedApi.reducerPath]: generatedApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(generatedApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
