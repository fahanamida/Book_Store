import React, { createContext }  from 'react'
import { useState , useEffect } from 'react'
import { useContext } from 'react'

export const authRoleContext=createContext()

function AuthContextApi({children}) {

    const [role,setRole]=useState("")

    useEffect(()=>{
        if(sessionStorage.getItem('token') &&  sessionStorage.getItem('role')){
            setRole(sessionStorage.getItem('role'))
        }
    },[role])

  return (
    <>
      <authRoleContext.Provider value={{role}}>
        {children}
      </authRoleContext.Provider>
    </>
  )
}

export default AuthContextApi
