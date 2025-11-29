import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="fixed top-5 left-5 right-5 m-5 bg-gray-900 p-3 text-white rounded-2xl  lg:mr-100 lg:ml-100 ">
      <ul className="flex flex-wrap gap-5 m-1 md:gap-18  ">
        <Link to="/projects"><li className="nav-item">Projects</li></Link>
        <Link to="/about"><li className="nav-item">About</li></Link>
        <Link to="/contact"><li className="nav-item">Contact</li></Link>
        <Link to="/qulification"><li className="nav-item">Qulification</li></Link>
        <Link to="/testimonials"><li className="nav-item">Testimonials</li></Link>
      </ul>
    </div>
  )
}

export default Navbar
