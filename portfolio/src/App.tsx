 import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import Projects from './componets/projects'
import About from './componets/About'
import Testimonials from './componets/Testimonials'
import Qulification from './componets/Qulification'
import Contact from './componets/Contact'

function App() {
 
  return (
    <>
    <div className='flex'>
      <Navbar></Navbar>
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
