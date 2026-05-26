import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'
const App = () => {
  const user = "adidas"
  const age = 24
  return (
    <div>
      <div className="card"><h1>darshita maheshwari</h1>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p></div>
      <div className="card"><h1>darshita maheshwari</h1>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p></div>
      <Card/> 
      {Card()}

      <h1>hello i am {user}</h1>
      <h2>i am {age} years old</h2>
      <Navbar/>
    </div>
    
  )
}

export default App
