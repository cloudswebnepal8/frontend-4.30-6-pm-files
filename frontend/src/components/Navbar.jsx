import { Link, NavLink } from "react-router-dom"
import { Navlinks } from "../constants/Navlinks"
import { useState } from "react"
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"

function Navbar() {
  const [open, setOpen] = useState(false)  //true
  return (
    <header className="flex justify-between items-center bg-gray-500 text-white p-2 fixed w-full">
      <NavLink to="/" className="text-center flex sm:flex-row flex-col sm:gap-2 items-center justify-center">
        <img src="profile.png" className="h-10 w-15" />
        <h1>Devin Nepal</h1>

      </NavLink>

      <button onClick={() => setOpen(!open)} className="sm:hidden font-bold border border-gray-300 px-2 relative left-28 text-xl h-10">{open ? <HiOutlineX /> : <HiOutlineMenu />}</button>

      <nav className="relative right-15">
        <ul className="sm:flex gap-6 hidden font-semibold">
          {
            Navlinks.map((link, index) => (
              <li key={index}>
                <Link to={link.path}>{link.name}</Link>
              </li>
            ))

          }
        </ul>


      </nav>


      {
        open &&


        <ul className="absolute right-0 top-20 w-full text-gray-100  font-semibold bg-gray-500 border-t-2 ">
          {
            Navlinks.map((link, index) => (
              <li key={index} className="relative left-8 py-1 my-8">
                <Link onClick={() => setOpen(false)} to={link.path}>{link.name}</Link>
              </li>
            ))

          }
        </ul>


      }

    </header>
  )
}

export default Navbar