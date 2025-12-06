import React from "react";

const CardCatalogo = ({ title, description, price, img }) => {
  return (
    <div className="flex flex-col  justify-between bg-gray-100/65 p-6 md:p-8  shadow-lg m-4">
      <div className="space-y-3">
        <p className="font-virmature text-3xl md:text-4xl text-primary">{title}</p>
        <p className="mt-8">{description}</p>
        <p>{price}</p>
        <div className="my-4">
          <button className="px-8 py-2 bg-black text-center rounded-full cursor-pointer hover:bg-primary transition-colors duration-300">
            <p className="font-medium text-lg text-white">Fazer encomenda</p>
          </button>
        </div>
      </div>
      <div className="overflow-hidden">
        <img
          src={img}
          alt=""
          className="w-80 h-80 object-cover rounded-lg "
        />
      </div>
    </div>
  );
};

export default CardCatalogo;
