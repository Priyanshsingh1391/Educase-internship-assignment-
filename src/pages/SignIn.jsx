import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const SignIn = () => {
  const navigate=useNavigate();
  return (
   <div className="flex items-center justify-center  bg-gray-50">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-sm p-6 min-h-screen">
        <div className='justify-start items-start flex flex-col'>
        <h2 className="text-2xl font-semibold text-gray-900 text-rubik"> 
          Signin to your <br /> PopX account
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Lorem ipsum dolor sit amet,<br/> consectetur adipiscing elit,
        </p>
    </div>
       
        <form className="mt-6 space-y-4">
         
          <div className="justify-start items-start flex flex-col">
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="email"
              className="text-sm font-medium text-purple-600"
            >
              Email Address
            </label>
            </span>
            <input
              type="email"
              id="email"
              placeholder="Enter email address"
              className="w-full px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

       
          <div className="justify-start items-start flex flex-col ">
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="password"
              className="text-sm font-medium text-purple-600"
            >
              Password
            </label>
            </span>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

         
          <button onClick={()=>{navigate('/landing-page')}}
            type="submit"
            className="w-64 py-2 bg-gray-300 text-white rounded-md font-medium  hover:bg-gray-400 transition-colors mt-2"
            
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignIn
