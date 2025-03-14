import React from 'react'
import Login from './pages/Login'
import SignUp from './pages/Sign'
import MyPage from './pages/MyPage'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/mypage' element={<MyPage/>}/>
    </Routes>
  );
};

export default App
