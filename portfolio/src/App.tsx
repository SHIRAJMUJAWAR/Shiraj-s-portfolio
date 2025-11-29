 import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import Projects from './componets/projects'
import About from './componets/About'
import Testimonials from './componets/Testimonials'
import Qulification from './componets/Qulification'
import Contact from './componets/Contact'
import Home from './componets/Home'

function App() {
 
  return (
    <>
    <div className='flex'>
      <Navbar></Navbar> 
      <Home></Home>
      <Routes>
        <Route path='/projects' element={<Projects/>}/> 
        <Route path='/about' element={<About/>}/> 
        <Route path='/testimonials' element={<Testimonials/>}/> 
        <Route path='/qulification' element={<Qulification/>}/> 
        <Route path='/contact' element={<Contact/>}/> 
    
        </Routes>
        
    </div>
        
    </>
  )
}

export default App
