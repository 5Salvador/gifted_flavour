import React from "react";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  const linksRapidos = [
    { name: "Início", path: "/" },
    { name: "Sobre", path: "/about" },
    { name: "Produtos", path: "/services" },
    { name: "Contacto", path: "/contact" },
  ];

  const produtos = [
    { name: "Buquês", path: "" },
    { name: "Box Flowers", path: "/" },
    { name: "Orquídeass", path: "/" },
    { name: "Quadros", path: "/" },
    { name: "Decoração", path: "/" },
    { name: "Doces", path: "/" },
  ];

  const contactoInfo = [
    { icon: "📞", detail: "+258 87 780 3158" },
    { icon: "📧", detail: "giftedflavour@gmail.com" },
    { icon: "📍", detail: "Maputo, Mozambique" },
    { icon: "⏰", detail: "Seg-Sab: 8:30 - 17:00" },
  ];

  return (
    <footer className="w-full bg-[#2d3748]">
      {/* Footer Content */}
      <section className="max-w-7xl px-4 flex flex-col md:flex-row justify-between  md:items-start py-8 mx-auto  gap-6">
        {/* Company logo and social media icons*/}
        <div className="flex flex-col space-y-3 w-96 md:w-1/4 mb-6 md:mb-0">
          <div className="flex flex-col space-y-2">
            <span className="font-themunday text-2xl font-semibold text-primary">
              Gifted Flavour
            </span>
            <span className="text-gray-300">
              Transformando momentos especiais em memórias eternas através de
              flores, presentes e decoração personalizada.
            </span>
          </div>

          {/* Socail media icons */}
          <div className="flex flex-row gap-2">
            <a href="#" className="text-gift hover:text-primary">
              <FaSquareInstagram size={24}/>
            </a>
             <a href="#" className="text-gift hover:text-primary">
              <FaFacebook size={24} />
            </a>
             
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col w-96 md:w-1/4 mb-6 md:mb-0">
          <h3 className="font-semibold text-lg mb-4 text-primary">
            Links Rápidos
          </h3>

          <ul className="space-y-2 text-gray-300">
            {linksRapidos.map((link, index) => (
              <li key={index}>
                <a href={link.path} className="hover:underline hover:text-gold duration-300">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col w-96 md:w-1/4 mb-6 md:mb-0">
          <h3 className="font-semibold text-lg mb-4 text-primary">Produto</h3>
          <ul className="space-y-2 text-gray-300 ">
            {produtos.map((produto, index) => (
              <li key={index}>
                <a href={produto.path} className="hover:underline hover:text-gold duration-300">{produto.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col w-96 md:w-1/4 mb-6 md:mb-0">
          <h3 className="font-semibold text-lg mb-4 text-primary">Contacto</h3>
          <ul className="space-y-2 text-gray-300">
            {contactoInfo.map((info, index) => (
              <li key={index} className="flex items-center gap-2">
                <span>{info.icon}</span>
                <span>{info.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="p-4 bg-primary">
        <p className="text-center">
          @ {new Date().getFullYear()} Gifted Flavour. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
