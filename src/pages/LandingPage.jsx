import React from 'react'
import image from '../assets/image.png'
import { useLocation } from "react-router-dom";
const LandingPage = () => {
  const location = useLocation();
  const { name = "Marry Doe", email = "Marry@gmail.com" } =
    location.state || {};

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      
      <div className="w-[375px] h-[812px] bg-[#F7F8F9] rounded-xl shadow-sm overflow-hidden">
        
      
        <div className="w-full h-[68px] bg-white shadow-[0px_3px_6px_#00000007] flex items-center px-4">
          <h2 className="text-lg font-semibold text-gray-800">Account Settings</h2>
        </div>

       
        <div className="p-6">
         
          <div className="flex items-start space-x-4">
           
            <div className="relative">
              <img
                src={image}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover"
              />
             
              <div className="absolute bottom-0 right-0 bg-purple-600 p-1 rounded-full cursor-pointer">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7h4l2-3h6l2 3h4v13H3V7z"
                  />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">{name}</h3>
              <p className="text-sm text-gray-500">{email}</p>
            </div>
          </div>

          
          <p className="text-sm text-gray-600 mt-4 leading-relaxed text-rubix font-medium">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
