import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router';
import React from 'react'

const Protected = ({children}) => {

    const {loading , user} = useAuth();
    const navigate = useNavigate();
    if(loading){
        return (<h1>Loading....</h1>)
    }
    if(!user){
        navigate('/login')
    }
  return (
    <div>
      
    </div>
  )
}

export default Protected
