import React from 'react'


const Contact = () => {
    return (
        <>
            <section className="relative bg-linear-to-br from-primary to-gift w-full min-h-[50vh] flex justify-center items-center">
             <div className='hidden md:block absolute bottom-6 right-10 opacity-50'>
               <img src="/GF2.jpg" alt="" className="w-80 h-80 object-cover rounded-lg "/>
             </div>
            </section>
            <div className='flex flex-col justify-center items-center'>
                <h1 className='text-4xl font-bold mt-6 mb-6'>Contact Us</h1>

            </div>
        </>
    )
}

export default Contact
