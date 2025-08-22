import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const UserDetail = () => {
const navigate=useNavigate();
  const [name, setName] = useState('Marry Doe');
  const [email, setEmail] = useState('Marry@gmail.com');

   const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/landing-page", { state: { name, email } });
  };
  return (
     
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-sm p-6">
        {/* Heading */}
       <div className='pl-0'>
        <h2 className="text-2xl font-semibold text-gray-900 text-rubix">
          Create your <br /> PopX account
        </h2>
      </div>
        {/* Form */}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className='justify-start items-start flex flex-col' >
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="fullname"
              className="text-sm font-medium text-purple-600"
            >
              Full Name<span className="text-red-500">*</span>
            </label>
            </span>
            <input value={name} onChange={(e)=>{setName(e.target.value)}}
              type="text"
              id="fullname"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Phone Number */}
          <div className='justify-start items-start flex flex-col'>
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="phone"
              className="text-sm font-medium text-purple-600"
            >
              Phone number<span className="text-red-500">*</span>
            </label>
            </span>
            <input
              type="text"
              id="phone"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Email */}
          <div className='justify-start items-start flex flex-col'>
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="email"
              className="text-sm font-medium text-purple-600"
            >
              Email address<span className="text-red-500">*</span>
            </label>
            </span>
            <input onChange={(e)=>{setEmail(e.target.value)}} value={email}
              type="email"
              id="email"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div className='justify-start items-start flex flex-col'>
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="password"
              className="text-sm font-medium text-purple-600"
            >
              Password<span className="text-red-500">*</span>
            </label>
            </span>
            <input
              type="password"
              id="password"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Company Name */}
          <div className='justify-start items-start flex flex-col'>
            <span className='z-10 mb-[-10px] bg-white px-1'>
            <label
              htmlFor="company"
              className="text-sm font-medium text-purple-600"
            >
              Company name
            </label>
            </span>
            <input
              type="text"
              id="company"
              placeholder="Marry Doe"
              className="w-full mt-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Agency Radio */}
          <div>
            <div className='justify-start'>
            <p className="text-sm">
              Are you an Agency?<span className="text-red-500">*</span>
            </p>
            </div>
            <div className="flex items-center space-x-4 mt-2">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  className="text-purple-600 focus:ring-purple-500"
                  defaultChecked
                />
                <span className="text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  className="text-purple-600 focus:ring-purple-600"
                />
                <span className="text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>

          {/* Button */}
          <button onClick={()=>{navigate('/landing-page',{state:{name,email}})}}
            type="submit"
            className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md font-medium transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  )

}

export default UserDetail
