import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState("")
  // "" this is the value of title initially
  const submitHandler=(e)=>{
  e.preventDefault()
  console.log("form submit handler ",title);
  setTitle("")
}
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text" placeholder='enter your name' value={title}
        onChange={(e)=>{
          console.log(e.target.value)
          setTitle(e.target.value)
        }}
         />
         <button>submit</button>
      </form>
    </div>
  )
}

export default App
