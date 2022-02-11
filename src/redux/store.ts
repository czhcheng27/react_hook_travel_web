// import { createStore } from 'redux'
// import languageReducer from './language/languageReducer'

// const store = createStore(languageReducer)

// export type RootState = ReturnType<typeof store.getState>

// export default store


//redux最核心的管理对象store
import { createStore, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import { actionLog } from './middlewares/actionLog'
import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import reducer from './reducer'
import storage from "redux-persist/lib/storage";

// const store = createStore(reducer, applyMiddleware(thunk, actionLog))

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["signIn"]
  }

const persistedReducer = persistReducer(persistConfig, reducer)

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(), actionLog],
    devTools: true,
})

const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type RootReducer = ReturnType<typeof store.dispatch>

//向外默认暴露store
export default { store, persistor}