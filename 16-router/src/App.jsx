 import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Product from './pages/Product'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
 const App = () => {
   return (
     <div>
      {/* <h1>this is navbar</h1> */}
       <div>
        {/* <a href="/">home</a>
        <a href="/about">about</a>
        <a href="/contact">contact</a>  */}
        {/* but if we use anchor tag things are gonna reload so we use link */}
        {/* <Link to='/'>Home</Link>
        <Link to='/about'>about</Link>
        <Link to='/contact'>contact</Link> */}  
      <Navbar/>
      </div>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:id' element={<CourseDetail/>}/>
        
        {/* <Route path='/product' element={<Product/>}/> */}
        
        {/* {/* <Route path='/product/men' element={<Men/>}/>
        <Route path='/product/women' element={<Women/>}/> */}  
        {/* this is the normal method we need to use nested routes so now we will close product insted of making it self closing */}

        
        <Route path='/product' element={<Product/>}>
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
          <Route path='kids' element={<Kids/>}/>
          </Route>
        <Route path='*' element={<Notfound/>}/>
       </Routes>
     </div>
   )
 }
 
 export default App
 
//browerRouter 
// shrerians.com =/
// shrerians.com/courses =/courses
// shrerians.com/about =/about

//hashRouter
//memoryRouter



