import React from "react";
import Card from "../components/Card";
import { imagens, whyUsData, firstCatalog } from "../utils/data.jsx";
import Encomendar from "../components/Encomendar.jsx";
import CardCatalogo from "../components/catalogo/CardCatalogo.jsx";




const Home = () => {
    
   
    return (
        <>
            <div className="w-full bg-gray-300 min-h-screen items-center justify-center py-16 px-8">
               <div className="mb-20">
                <h2 className="text-3xl md:text-5xl font-bold text-center text-gift mb-4">Nossos Produtos</h2>
        
                <p className="text-center text-gray-700 mb-10">
                    Descubra a beleza das nossas flores artesanais e presentes personalizados
                </p>
               </div>
                <div className="flex flex-col md:flex-row items-center justify-center p-2">
                    {
                        imagens.map((img, index) => (
                            <img key={index} src={img} alt={`Produto ${index + 1}`} className="w-80 md:w-1/5  h-auto m-4 inline-block" />
                        ))
                    }

                </div>
            </div>
            <div className="w-full flex-col px-16">
                {/*Flowers Gallery Section */}

                {/* Why Us Section */}
                <div className="my-20">
                    <h2 className="text-center text-3xl md:text-5xl font-bold text-gift my-2">
                        Por Que Nos Escolher?
                    </h2>
                    <p className="text-center my-5 text-gray-600 text-lg">
                        Dedicação, qualidade e amor em cada detalhe
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 p-8">
                        {whyUsData.map((item, index) => (
                            <Card
                                key={index}
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="w-full flex-col items-center justify-center py-20 px-8 bg-gray-100">
                {/* First Catalog Section */}
                <h2 className="text-center text-3xl md:text-5xl font-bold text-gift my-2">
                    Catálogo em Destaque
                </h2>
                <p className="text-center my-5 text-gray-600 text-lg">
                    Explore nosso catálogo exclusivo de flores artesanais
                </p>
                <div className="grid grid-cols-1 md:grid md:grid-cols-3 xl:grid-cols-4 items-center justify-center">
                    {firstCatalog.map((item, index) => (
                        <CardCatalogo
                          key={index}
                          title={item.title}
                          description={item.description}
                          price={item.price}
                          img={item.img} 
                        />
                    ))}
                </div>
            </div>
            <Encomendar />
                
        </>
    );
};

export default Home;
