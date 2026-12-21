import React from 'react'
import {conatiner , Logo , Logout} from "../index.js";
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function header() {
  const authStatus = useSelector((state) => {
    state.auth.status
  })

  const navigate = useNavigate()
// navigation takes place  by looping over an array 
  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]


  return (
   <header className='py-3 shadow bg-gray-500 '>
    <conatiner> 
      <nav className='flex'>
    <div className='mr-4'>
    <Link to='/'>
    <Logo width='70px'>

    </Logo>
    </Link>
    </div>
    <ul className='flex ml-auto'>
{navItems.map((item) => 
item.active ? ( <li key={item.name}>
  <button onClick={() => {navigate(item.slug)}}
    className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'>
    {item.name}
  </button>
</li>
): null)} 
    </ul>
    {authStatus && (
    <li>
      <Logout/> 
    </li>
    )}
      </nav>
      </conatiner> </header>
  )
}

export default header