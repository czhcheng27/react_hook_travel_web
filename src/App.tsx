import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import styles from './App.module.css'
import { DetailPage, HomePage, RegisterPage, SignInPage } from "./pages";


function App() {
  return (
    <div className={styles.App}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/signin' element={<SignInPage/>} />
          <Route path='/register' element={<RegisterPage/>} />
          <Route path='/detail/:touristRouteId' element={<DetailPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
