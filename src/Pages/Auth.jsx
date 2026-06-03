import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { googleSigninApi, signinApi, signupApi } from '../services/allApi'
import { toast } from 'react-toastify'
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from "jwt-decode"

function Auth({ register }) {

  const navigate = useNavigate()

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: ""
  })

  const handleRegister = async () => {
    const { username, email, password } = user

    if (!username || !email || !password) {
      toast.info("Enter Valid Data")
    }
    else {
      const response = await signupApi(user)

      if (response.status === 200) {
        toast.success("Signup Successful")
        setUser({
          username: "",
          email: "",
          password: ""
        })
        navigate('/login')
      }
      else {
        toast.error("Signup Failed")
      }
    }
  }

  const handleLogin = async () => {
    const { email, password } = user

    if (!email || !password) {
      toast.info("Enter Valid Data")
    }
    else {
      const response = await signinApi(user)

      if (response.status === 200) {
        sessionStorage.setItem('token', response?.data?.token)
        sessionStorage.setItem('uname', response?.data?.username)
        sessionStorage.setItem('dp', response?.data?.profile)
        sessionStorage.setItem('bio', response?.data?.bio)
        sessionStorage.setItem('role', response?.data?.role)

        toast.success("Signin Successful")

        setUser({
          username: "",
          email: "",
          password: ""
        })

        if (response?.data?.role === "admin") {
          navigate('/admin-dashboard')
        } else {
          navigate('/')
        }
      }
      else {
        toast.error(response?.data || "Login Failed")
      }
    }
  }

  const handleGoogleLogin = async (credential) => {

    const decode_value = jwtDecode(credential?.credential)

    const data = {
      username: decode_value?.given_name,
      email: decode_value?.email,
      profile: decode_value?.picture
    }

    const response = await googleSigninApi(data)

    if (response.status === 200) {

      toast.success("Signin Successful")

      sessionStorage.setItem('token', response?.data?.token)
      sessionStorage.setItem('uname', response?.data?.username)
      sessionStorage.setItem('dp', response?.data?.profile)
      sessionStorage.setItem('bio', response?.data?.bio)
      sessionStorage.setItem('role', response?.data?.role)

      navigate('/')
    }
    else {
      toast.error("Signin Failed !!")
    }
  }

  return (
    <>
      <div className='w-full min-h-screen bg-[url(/login.webp)] bg-cover bg-center flex justify-center items-center px-4 relative'>

        {/* Dark Overlay */}
        <div className='absolute inset-0 bg-black/80'></div>

        {/* Auth Card */}
        <div className='relative z-10 w-full max-w-md p-8 rounded-2xl border border-yellow-500 bg-black/50 backdrop-blur-md shadow-[0_0_30px_rgba(234,179,8,0.25)]'>

          {/* Logo */}
          <div className='flex justify-center'>
            <img
              src="./userlogo.png"
              alt="user"
              className='h-36 drop-shadow-[0_0_15px_rgba(234,179,8,0.7)]'
            />
          </div>

          {/* Heading */}
          <h1 className='text-4xl font-bold text-center text-yellow-400 mt-2'>
            {register ? "Register" : "Login"}
          </h1>

          <div className='mt-8'>

            {/* Email */}
            <input
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder='Email Address'
              className='w-full p-3 bg-gray-900 border border-yellow-500 rounded-lg text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-yellow-400'
            />

            {/* Username */}
            {
              register &&
              <input
                type="text"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                placeholder='Username'
                className='w-full p-3 mt-4 bg-gray-900 border border-yellow-500 rounded-lg text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-yellow-400'
              />
            }

            {/* Password */}
            <input
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder='Password'
              className='w-full p-3 mt-4 bg-gray-900 border border-yellow-500 rounded-lg text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-yellow-400'
            />

            {/* Info */}
            <div className='flex flex-col md:flex-row md:justify-between mt-2 text-xs'>

              <span className='text-yellow-300'>
                Never Share Your Password With Others
              </span>

              {
                !register &&
                <span className='text-yellow-400 underline cursor-pointer mt-1 md:mt-0'>
                  Forgot Password?
                </span>
              }

            </div>

            {/* Button */}
            {
              register
                ?
                <button
                  onClick={handleRegister}
                  className='w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg mt-5 transition duration-300'
                >
                  Register
                </button>
                :
                <>
                  <button
                    onClick={handleLogin}
                    className='w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-lg mt-5 transition duration-300'
                  >
                    Login
                  </button>

                  {/* Divider */}
                  <div className='my-6 flex items-center justify-center gap-3'>
                    <span className='border-t border-yellow-500 w-20'></span>
                    <span className='text-yellow-400'>OR</span>
                    <span className='border-t border-yellow-500 w-20'></span>
                  </div>

                  {/* Google Login */}
                  <div className='flex justify-center'>
                    <GoogleLogin
                      onSuccess={(credentialResponse) =>
                        handleGoogleLogin(credentialResponse)
                      }
                      onError={() => console.log('Login Failed')}
                    />
                  </div>
                </>
            }

          </div>

          {/* Bottom Link */}
          <div className='mt-6 text-center'>

            {
              register
                ?
                <p className='text-gray-300'>
                  Already a User?{" "}
                  <Link
                    to={'/login'}
                    className='text-yellow-400 hover:text-yellow-300 underline'
                  >
                    Login
                  </Link>
                </p>
                :
                <p className='text-gray-300'>
                  Are You a New User?{" "}
                  <Link
                    to={'/register'}
                    className='text-yellow-400 hover:text-yellow-300 underline'
                  >
                    Register
                  </Link>
                </p>
            }

          </div>

        </div>
      </div>
    </>
  )
}

export default Auth