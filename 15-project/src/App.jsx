 import React, { useEffect, useState } from 'react'
 import axios from 'axios'

 const App = () => {
  const [userData, setuserData] = useState([])
  const [index, setindex] = useState(1)
   const getData= async ()=>{
  console.log('DATA AA GYA');
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
   console.log(response.data);
    setuserData(response.data)

 }
 let printuserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

if (userData.length>0){
  printuserData=userData.map(function(elem,idx){
    return <div key={idx}><a href={elem.url}> <div className='h-40 w-44 bg-white rounded-xl'><img className='h-full object-cover' src={elem.download_url}/></div>
    <h2>{elem.author}</h2></a></div>
  })
}
useEffect(function(){
getData()
},[index])

   return (
     <div className='bg-black p-4 h-screen text-white'>
      <h1 className='fixed bg-red-400 font-bold'>{index}</h1>
    {/* <button onClick={getData}
    className='bg-green-600 active:scale-95 mb-3 px-5 py-2 rounded'>get data</button> */}
    <div className='flex flex-wrap gap-4 h-[82%]'>{printuserData}</div>
    <div className='flex justify-center items-center text-4xl '>
      <button onClick={()=>{
        if (index>1) {
          setindex(index-1)
           setuserData([])
        }
       
        // console.log("prev button clicked");
      }} className='bg-red-500 rounded px-5 py-2 font-bold m-10'>prev</button>
      <h3>page {index}</h3>
<button onClick={()=>{
 //console.log("next button clicked");
   setuserData([])
  setindex(index+1)
}} className='bg-red-500 rounded px-5 py-2 font-bold m-10'>next</button>    </div>
     </div>
   )
 }
 
 export default App
 
