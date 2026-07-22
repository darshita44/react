
import React from 'react'
import { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  const [theme, settheme] = useState("light")
  return (
    <div>
    
    <h1>theme is {theme}</h1>
    <Navbar/>
    </div>
  )
}

export default App

