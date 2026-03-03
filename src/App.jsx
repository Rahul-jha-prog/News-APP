import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './navbar.jsx'
import { useState } from 'react';
import About from './components/About.jsx'
import Login from './components/Login.jsx'
import Home from './components/Home.jsx'
import Footer from './components/Footer.jsx'
const App = () => {
  const [category,setCategory]=useState('general');
  return (
    <>
      <Navbar/>
      <div className='set-category h-18 md:h-10 w-full flex-wrap bg-[#213C51] flex items-center space-x-4 px-2'>
          <span className='text-gray-300 font-bold cursor-pointer hover:drop-shadow-lg' onClick={(e)=>setCategory(e.target.innerText.toLowerCase())}>Business</span>
          <span className='text-gray-300 font-bold cursor-pointer hover:drop-shadow-lg' onClick={(e)=>setCategory(e.target.innerText.toLowerCase())}>Entertainment</span>
          <span className='text-gray-300 font-bold cursor-pointer hover:drop-shadow-lg' onClick={(e)=>setCategory(e.target.innerText.toLowerCase())}>Health</span>
          <span className='text-gray-300 font-bold cursor-pointer hover:drop-shadow-lg' onClick={(e)=>setCategory(e.target.innerText.toLowerCase())}>Sports</span>
          <span className='text-gray-300 font-bold cursor-pointer hover:drop-shadow-lg' onClick={(e)=>setCategory(e.target.innerText.toLowerCase())}>Technology</span>
        </div>
      <Routes>
        <Route path='/' element={<Home category={category}/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
      </Routes>
      <Footer/>
    </>
  )          
}
export default App
