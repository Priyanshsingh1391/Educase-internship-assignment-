import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate=useNavigate();
  return (
    <div className='justify-end items-center h-screen  flex flex-col bg-white'>
       
        <div className='text-3xl font-bold text-gray-800 mb-4'>
            <h1>Welcome to PopX</h1>
        </div>
        <p className='text-gray-500'>Lorem ipsum, dolor sit amet,<br></br> consectetur adipisicing elit.</p>
       <div class="flex flex-col items-center space-y-4 mt-6">
 
  <button onClick={()=>{navigate('/user-detail')}}
   class="bg-[#7C3AED] text-white font-semibold py-3 px-6 rounded-md w-64 hover:bg-[#6B21A8] transition">
    Create Account
  </button>


  <Link to='signIn' class="bg-[#E9D5FF] text-black font-medium py-3 px-6 rounded-md w-64 hover:bg-[#D8B4FE] transition">
    Already Registered? Login
  </Link>
</div>

      
    </div>
  )
}

export default Home
