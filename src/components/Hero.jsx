import React from 'react'
import imageFlower from "../assets/images/flower-png-17937.png"
import Button from './Button'

const Hero = () => {
  return (
   <div className='flex justify-center p-20'>
     <div className='max-w-7xl flex flex-col md:flex-row items-center md:justify-between px-6 md:px-0 py-12 md:py-24 gap-6 md:gap-0'>
        <div className='md:w-1/2 space-y-4'>
        <div>
          <h1 className="text-3xl md:text-7xl font-bold mb-6 font-virmature text-primary">
           Da significado ao seu dia
          </h1>
          <p className='text-4xl font-themunday'>Gifted flavour</p>
          <p className='text-xl text font-roboto'>Flores artesanais, presentes personalizados e decorações únicas para celebrar a vida</p>
        </div>
         <div className='flex flex-col md:flex-row items-center gap-6 mt-6'>
           <Button text="Explore Produtos" />
           <button className='px-8 py-4 bg-black text-center rounded-full cursor-pointer hover:bg-primary transition-colors duration-300'>
            <p className='font-medium text-lg text-white'>Fazer encomenda</p>
           </button>
         </div>

        </div>
        <div className='md:w-1/2'>
          <div className=''>
            <img src={imageFlower} alt="" />
          </div>
        </div>
    </div>
   </div>
  )
}

export default Hero
