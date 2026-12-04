import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { PersistedState, persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import appsReducer from "./slices/appsSlice";
import { syncWithInitialApps } from "./slices/appsSlice/sync";
import { AppsState } from "./slices/appsSlice/types";
import taskbarReducer from "./slices/taskbarSlice";
import windowsReducer from "./slices/windowsSlice";

const reducers = combineReducers({
	apps: appsReducer,
	taskbar: taskbarReducer,
	windows: windowsReducer,
});

// Bump when the persisted shape changes. State older than
// OLDEST_MIGRATABLE_VERSION is discarded; newer state has its apps synced.
const PERSIST_VERSION = 5;
const OLDEST_MIGRATABLE_VERSION = 3;

type PersistedRoot = PersistedState & { apps?: AppsState };

const persistConfig = {
	key: "root",
	storage,
	version: PERSIST_VERSION,
	serialize: true,
	debounce: 1000,
	migrate: (state: PersistedState) => {
		const root = state as PersistedRoot | undefined;
		const version = root?._persist?.version ?? -1;
		if (!root?.apps || version < OLDEST_MIGRATABLE_VERSION) {
			return Promise.resolve(undefined);
		}
		return Promise.resolve({
			...root,
			apps: syncWithInitialApps(root.apps),
		} as PersistedState);
	},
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
