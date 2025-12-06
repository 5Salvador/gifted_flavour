import React from 'react'
import Button from './Button'

const Encomendar = () => {
    return (
        <section className='w-full h-[50vh] flex items-center justify-center text-white bg-linear-to-r from-primary to-red-700'>
            <div className='flex flex-col max-w-7xl space-y-4'>
                <h2 className='text-3xl md:text-5xl font-bold text-center'>Pronto para criar algo especial?</h2>
                <p className='text-center text-lg md:text-xl'>Entre em contato conosco hoje mesmo e transforme seus momentos especiais em memórias inesquecíveis!</p>
                
                <div className='w-auto'>
                    <a href="">
                        <Button text="Fazer Encomenda" />
                    </a>
                </div>

            </div>
        </section>
    )
}

export default Encomendar
