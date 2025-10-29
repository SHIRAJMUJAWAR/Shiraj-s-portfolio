import { Link } from "react-router-dom"

 
 
 function Navbar() {
  return (
    <div className="fixed top-5 m-5  bg-gray-900 p-3 text-white rounded-2xl lg:left-125 right-120 bg-gray-900" >
      <ul className='nav nav-pills flex gap-10   mr-50'>
        <Link to='/projects'> <li className="nav-item ">Projects</li></Link>
        <Link to='/about'> <li className="nav-item ">About</li></Link>
        <Link to='/contact'> <li className="nav-item ">Contact</li></Link>
        <Link to='/qulification'> <li className="nav-item ">Qulification</li></Link>
        <Link to='/testimonials'>  <li className="nav-item ">Testimonials</li></Link>
 
      </ul>
    </div>
  )
}

export default Navbar
