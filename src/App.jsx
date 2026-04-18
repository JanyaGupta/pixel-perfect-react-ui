import { useState } from 'react'
import './App.css'
import { BrowserRouter,  Route, Routes } from 'react-router-dom'
import Landingpage from './Landingpage'
import Signup from './Signup'
import Login from './Login'
import Profile from './Profile'

function App() {
  

  return (
    <>
      <BrowserRouter> 
      <Routes> 
      <Route path="/" element={<Landingpage />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Profile" element={<Profile />} />
      </Routes>
      </BrowserRouter>
       
    </>
  )
}

export default App
