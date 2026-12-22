import React , {useEffect , useState} from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Protected({children , authentication = true}) {

    const [loading , setLoading] = useState(true) ; 
    const navigate = useNavigate() ; 
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        if(authentication && authStatus !== authentication)
        {
            navigate('/login')
        }
        else if(! authentication && authStatus !== authentication) // matlab authstatus agar false aya to login page pe navigate krdo 
        {
            navigate("/")
        }
        setLoading(false)
    } , [authStatus , navigate , authentication])

  return loader ? <h1>Loading ... </h1> :<> {children} </>
}

export default Protected