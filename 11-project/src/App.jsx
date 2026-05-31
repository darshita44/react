 import React, { useState } from 'react'
 
 const App = () => {
  const submitHandle=(e)=>{
    e.preventDefault()
    const copytask =[...task]
    copytask.push({title,details})
    settask(copytask)
    console.log(task);
    
    // console.log(title);
    // console.log(details);
    setdetails('')
    settitle('')
  }
  const [title, settitle] = useState("")
  const [details, setdetails] = useState("")
  const [task, settask] = useState([])
  const deleteNote=(idx)=>{
    // console.log("notes deleted ");
    const copyTask =[...task]
    copyTask.splice(idx,1)
    settask(copyTask)
    
  }

   return (
     <div className='h-screen bg-black text-white m-1'>
       <form onSubmit={(e)=>{submitHandle(e)}}className='flex p-10 flex-col gap-5 items-start  '>
        <input className='px-5 py- border-2 rounded w-1/2' value={title} onChange={(e)=>{settitle(e.target.value)}}
        type="text" 
        placeholder='enter notes heading' 
        />
        <input type="text"  className='px-5 h-20 py- border-2 rounded w-1/2' placeholder='enter details' value={details} onChange={(e)=>{setdetails(e.target.value)}}></input>
        <button className='active:bg-gray-400 bg-white rounded border-2 w-1/2 text-black px-5 py-2'>add notes</button>
       </form>
       <div className=' p-10'>
        <h1 className='text-xl font-bold'>your notes</h1>
        <div className='flex flex-wrap h-full overflow-auto'>
       {task.map(function(elem,idx){
        return  <div key={idx} className='flex justify-between flex-col h-52 w-40 bg-white rounded m-1 '>
          <div>  <h1 className='text-black font-bold'>{elem.title}</h1>
         <h3 className='text-black'>{elem.details}</h3></div>
         <button onClick={()=>{
          deleteNote(idx)
         }} className='w-full bg-red-600 font-bold text-white text-xs rounded py-1 my-2 active:scale-95'>delete button</button>
        </div>
        
       })}
       
        </div>
       </div>
     </div>
   )
 }
 
 export default App
 
