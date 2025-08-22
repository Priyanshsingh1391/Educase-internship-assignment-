import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import UserDetail from './pages/UserDetail'
import SignIn from './pages/SignIn'
import LandingPage from './pages/LandingPage'

function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
   <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user-detail" element={<UserDetail />} />
      <Route path="/signIn" element={<SignIn />} />
      <Route path="/landing-page" element={<LandingPage/>} />
   </Routes>
   </BrowserRouter>
  )
}

export default App
