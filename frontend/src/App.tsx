import './App.css'
import { Toast } from "@heroui/react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home/home';
import Login from './pages/login/login';
import Register from './pages/register/register';
import Chat from './pages/chat/chat';
import Add from './pages/add/add';
import Profile from './pages/profile/profile';
import Inroom from './pages/inroom/inroom';
function App() {


  return (
    <BrowserRouter>
          <Toast.Provider/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/add" element={<Add />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/inroom" element={<Inroom />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
