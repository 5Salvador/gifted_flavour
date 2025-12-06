import React, { useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { FaXmark } from "react-icons/fa6";
function Navbar() {
    const [isVisible, setIsVisible] = useState(false);

    const handleClick = () => {
        setIsVisible(!isVisible);
    }

    const navLinks = [
        { name: "Início", path: "/" },
        { name: "Sobre", path: "/about" },
        { name: "Produtos", path: "/services" },
        { name: "Contacto", path: "/contact" },
    ]

    return (
        <>
            <nav className='top-0 left-0 w-full bg-primary shadow-md font-montserrat'>
                <div className='max-w-7xl md:flex-row items-center justify-between px-6 py-4 mx-auto flex'>
                    {/* Logo Section */}
                    <div className='flex felx-row gap-2 items-center'>
                        <div className='h-16 overflow-hidden'>
                            <img src="/Gifted-flavour.jpeg" alt="" className='h-16' />
                        </div>
                        <span className='font-semibold font-virmature md:text-4xl text-white hover:text-gift duration-300'>Gifted Flavour</span>
                    </div>

                    {/* Button for mobile menu */}

                    {isVisible ? (
                        <button onClick={handleClick} className="md:hidden text-white hover:text-gift">
                            <FaXmark size={28} />
                        </button>
                    ) : (
                        <button onClick={handleClick} className="md:hidden text-white hover:text-gift">
                            <GiHamburgerMenu size={28} />
                        </button>
                    )}

                    <div className="hidden md:flex flex-row justify-center items-center gap-8 p-2">
                        {navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.path}
                                className={`text-white hover:text-gift hover:border-b-2 duration-300 font-medium`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Menu */}
                    <div className={`md:hidden absolute top-20 left-0 w-full bg-primary shadow-md flex flex-col items-center justify-center gap-6 py-6 transition-all duration-300 ${isVisible ? 'block' : 'hidden'}`}>
                        {navLinks.map((link, index) => (
                            <a key={index}
                                href={link.path}
                                className={`text-white hover:text-gift hover:border-b-2 duration-300 font-medium`}
                            >
                                {link.name}

                            </a>
                        ))}
                    </div>

                </div>
            </nav>
        </>
    )
}

export default Navbar
