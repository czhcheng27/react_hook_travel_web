import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import axios from 'axios';
import './i18n/configs'
import { Provider } from 'react-redux';
import rootStore from './redux/store'
import { PersistGate } from "redux-persist/integration/react";

axios.defaults.headers['x-icode'] = 'D3A793E1C19D1147';

ReactDOM.render(
  <React.StrictMode>
    <Provider store={rootStore.store}>
      <PersistGate persistor={rootStore.persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
);