 import React from 'react'
 import axios from 'axios'
import { useState } from 'react'




 const App = () => {
//  async function getdata(){
//   // console.log("data aa gya");
//   // const response =await fetch('https://jsonplaceholder.typicode.com/todos/1')
//   //   console.log(response);
//   //   const data = await response.json()
//   //   console.log(data);    
//  }
 
const getdata = async ()=>{
  //const response =await axios.get('https://jsonplaceholder.typicode.com/todos/1')
  const response =await axios.get('https://picsum.photos/v2/list')

  console.log(response);
  console.log(response.data);
  setdata(response.data)
}


const [data, setdata] = useState([])



   return (
     <div>
       <button onClick={getdata}>get data</button>
    
     <div>
      {data.map((elem,idx)=>{
        return <h3>hello , {elem.author} ,{idx}</h3> 
      })}


     </div>
      </div>
   )
 }
 
 export default App
 
