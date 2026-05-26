 import React from 'react'
import Card from './components/Card'

 
 const App = () => {
   return (
     <div className='parent'>
   
      <Card user ="aman" age={18} img="https://images.unsplash.com/photo-1778875774934-8d301a9b3ac0?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D"/>
      <Card user ="sarthak" age={21} img="https://images.unsplash.com/photo-1779419171796-1aff900f9f60?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D"/>
      {/* <Card/>
      {Card()} */}
     </div>
   )
 }
 
 export default App
 
