import { useState , useEffect } from "react"
import { useDispatch } from "react-redux"
import authservice, { AuthService } from "./appwriteServices/auth"
import {login ,logout} from "./Features/authSlice.js"
import { Outlet } from "react-router-dom"

const [loading , setLoading]  = useState(true)
const dispatch = useDispatch()

useEffect(
  () => {
    authservice.getCurrentUser()
    .then((userData) => {
      if(userData)
        {
          dispatch(login({userData}))
    }
  
  else
  {
    dispatch(logout()) ; 
  }})
    .finally(
    () => {setLoading(false)}
    )
  } , []
)

function App() {

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-700">
      <div className="w-full block">
    <Header/>
    <main>
    // <Outlet/> 
    </main>
    <Footer/>
      </div>
    </div>
  ) : null 
}

export default App
