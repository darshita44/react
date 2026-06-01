 import React from 'react'
 
 const App = () => {
//  // localStorage.setItem('user','sarthak')
//   const user= localStorage.getItem('user')
//   localStorage.removeItem('user')
//   console.log(user);
  
const user={
  username:'sarthak',
  age:18,
  city:"bhopal"
}
localStorage.setItem('user',JSON.stringify(user))
/// local storage k 4 methods localStorage.getitem , .setitem , .removeitem , .clear()
const uservalue = JSON.parse(localStorage.getItem('user'))
// const uservalue = localStorage.getItem('user')
console.log(uservalue);
console.log(typeof(uservalue));






   return (
     <div>
       app 
     </div>
   )
 }
 
 export default App
 
