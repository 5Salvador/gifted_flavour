import React from 'react'

const Button = ({text}) => {
  return (
    <div className='px-8 py-4 p-  bg-linear-to-r from-primary to-red-700 text-center rounded-full cursor-pointer hover:bg-pink-300 transition-colors duration-300'>
      <p className='font-medium text-lg text-white'>{text}</p>
    </div>
  )
}

export default Button
