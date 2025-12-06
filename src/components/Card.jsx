import React from 'react'

const Card = ({icon, title, description}) => {
  return (
    <div className='flex flex-col h-96 w-3xs bg-gray-100 rounded-3xl  shadow-lg items-center justify-center p-4'>
       <div className='flex items-center justify-center'>
            <div>{icon}</div>
       </div>
       <div className='flex flex-col mt-10 items-center text-center px-4'>
            <h2 className='text-xl font-semibold mb-2 text-yellow-600'>{title}</h2>
            <div>
         <p className='text-gray-700'>{description}</p>
       </div>
       </div>
       
    </div>
  )
}

export default Card
