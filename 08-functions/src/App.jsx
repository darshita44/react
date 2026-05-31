 import React from 'react'
 
 const App = () => {
  function BtnClicked(){
    console.log("button is clicked");
    
  }
  function mouseEnter(){
    console.log("mouse is entered");
    
  }
  function inputChanging(elem){
    console.log(elem);
    
  }

  const pageScrooling=(speed)=>{
   console.log("page is changing");
   console.log("scrooling at speed"+speed);
   
   
  }
   return (
    //  <div >
    //    <p>hello , sarthak</p>
    //    <button onMouseEnter={mouseEnter} onClick={BtnClicked}>change user</button>
    //    <button className='m-10 bg-amber-600'onClick={function(){
    //     console.log("this is in a function");
        
      //  }}>explore this</button>
       /* <button onClick={()=>{
        console.log('this in an arrow function');
        
       }}>arrow button</button> */
         /* <input */
        /* //   onChange={()=>{ */
        /* // console.log("input pr change hua h ");
        //  }}
        // onChange={(elem)=>{ */
        /* //   console.log(elem.target.value);
          
        // }}
//         onChange={(elem)=>{ */
//           console.log(elem.target.value);
/*           
//         }}
//  type="text" placeholder='enter the name' /> 
     </div> */
   /* )
 } */



//  <div  onMouseMove={(elem)=>{
//   console.log(elem.clientX);
//   console.log(elem);
  
//  }} className='box h-50 w-200 bg-amber-800'>hrllo</div>


<div onWheel={(elem)=>{
  pageScrooling(elem.deltaY)
}}>
{/* <div onWheel={pageScrooling}> */}

  <div className="page1"></div>
  <div className="page2"></div>
  <div className="page3"></div>
  </div>
)}
 export default App
 
