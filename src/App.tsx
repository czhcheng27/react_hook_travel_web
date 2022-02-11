import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import styles from './App.module.css'
import { DetailPage, HomePage, RegisterPage, SearchPage, ShoppingCartPage, SignInPage } from "./pages";
import { useSelector } from './redux/hooks';

function App() {
  const jwt = useSelector(s => s.signIn.token)
  return (
    <div className={styles.App}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/signin' element={<SignInPage />} />
          <Route path='/register' element={<RegisterPage />} />
          <Route path='/detail/:touristRouteId' element={<DetailPage />} />
          <Route path='/search' >
            <Route path=':keywords' element={<SearchPage />} />
            <Route path='' element={<SearchPage />} />
          </Route>
          <Route path='/shoppingcart' element={ jwt !== null ? <ShoppingCartPage /> : <Navigate to='/signin'/>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
