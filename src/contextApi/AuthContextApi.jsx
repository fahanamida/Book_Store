import React, { createContext, useState, useEffect } from 'react'

export const authRoleContext = createContext()

function AuthContextApi({ children }) {

    const [role, setRole] = useState(
        sessionStorage.getItem('role') || ""
    )

    useEffect(() => {
        const token = sessionStorage.getItem('token')
        const userRole = sessionStorage.getItem('role')

        if (token && userRole) {
            setRole(userRole)
        }
    }, [])

    return (
        <authRoleContext.Provider value={{ role, setRole }}>
            {children}
        </authRoleContext.Provider>
    )
}

export default AuthContextApi 