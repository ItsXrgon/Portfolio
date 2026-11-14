import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { PersistedState, persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import appsReducer from "./slices/appsSlice";
import taskbarReducer from "./slices/taskbarSlice";
import windowsReducer from "./slices/windowsSlice";

const reducers = combineReducers({
	apps: appsReducer,
	taskbar: taskbarReducer,
	windows: windowsReducer,
});

// Bump when the persisted shape changes; older saved state is discarded.
const PERSIST_VERSION = 3;

const persistConfig = {
	key: "root",
	storage,
	version: PERSIST_VERSION,
	serialize: true,
	debounce: 1000,
	migrate: (state: PersistedState) =>
		Promise.resolve(
			state?._persist?.version === PERSIST_VERSION ? state : undefined,
		),
};

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
			},
			immutableCheck: false,
		}),
	devTools: process.env.NODE_ENV !== "production",
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

/**
 * The hook to use the app dispatch
 */
export const useAppDispatch: () => AppDispatch = useDispatch;

/**
 * The hook to use the app selector
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
