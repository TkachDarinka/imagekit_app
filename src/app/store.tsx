import {configureStore} from "@reduxjs/toolkit";
import {imagekitApi} from "../feather/api/imagekitApi.ts";

export const store = configureStore({
    reducer: {
        [imagekitApi.reducerPath]: imagekitApi.reducer,
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(imagekitApi.middleware)
})
// preloadedState: JSON.parse(localStorage.getItem('state')
//     || '{}') as { user: UserProfile, token: string }
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;