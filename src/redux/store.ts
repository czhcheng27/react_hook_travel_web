// import { createStore } from 'redux'
// import languageReducer from './language/languageReducer'

// const store = createStore(languageReducer)

// export type RootState = ReturnType<typeof store.getState>

// export default store


//redux最核心的管理对象store
import {createStore, applyMiddleware, combineReducers} from 'redux'
// import thunk from 'redux-thunk'
// import {composeWithDevTools} from 'redux-devtools-extension'

import reducer from './reducer'

const store = createStore(reducer, applyMiddleware())

export type RootState = ReturnType<typeof store.getState>
export type RootReducer = ReturnType<typeof store.dispatch>

//向外默认暴露store
export default store