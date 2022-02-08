import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import styles from './App.module.css'
import { HomePage } from "./pages";


function App() {
  return (
    <div className={styles.App}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/signin' element={<h1>sign in</h1>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
