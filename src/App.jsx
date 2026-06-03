import { useState, useEffect } from 'react'
import './App.css'
import Home from './Users/Page/Home'
import AllBook from './Users/Page/AllBook'
import Career from './Users/Page/Career'
import Contact from './Users/Page/Contact'
import UserProfile from './Users/Page/UserProfile'
import ViewBook from './Users/Page/ViewBook'

import Preloader from './components/Preloader'
import Pnf from './Pages/Pnf'
import Auth from './Pages/Auth'

import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'


import DashBoard from './Admin/Pages/DashBoard'
import BookList from './Admin/Pages/BookList'
import CareerList from './Admin/Pages/CareerList'
import Settings from './Admin/Pages/Settings'

import PaymentError from './Users/Page/paymentError'
import PaymentSuccess from './Users/Page/paymentSuccess'

import { useContext } from 'react'
import { authRoleContext } from './contextApi/AuthContextApi'

function App() {
  const [loading, setLoading] = useState(true)
  const { role } = useContext(authRoleContext)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 4000)
  }, [])
  return (
    <>
      <Routes>
        {/* User  */}
        <Route path='' element={loading ? <Preloader /> : <Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        {
          role === "user" &&
          <>
            <Route path='/books' element={<AllBook />} />
            <Route path='/books/:id/view' element={<ViewBook />} />
            <Route path='/career' element={<Career />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/user-profile' element={<UserProfile />} />
            <Route path='/payment-error' element={<PaymentError />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
          </>
        }
        {
          role === "admin" &&
          <>
            <Route path='/admin-dashboard' element={loading ? <Preloader /> : <DashBoard />} />
            <Route path='/admin-career' element={<CareerList />} />
            <Route path='/admin-books' element={<BookList />} />
            <Route path='/admin-settings' element={<Settings />} />
          </>
        }
        {/* Admin */}

        {/* pnf */}
        <Route path='/*' element={<Pnf />} />

      </Routes>
      <ToastContainer />
    </>
  )
}

export default App
