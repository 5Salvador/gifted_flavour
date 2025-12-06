import { BsStars } from "react-icons/bs";
import { GiCottonFlower } from "react-icons/gi";
import { TbTruckDelivery } from "react-icons/tb";
import { BsFillHeartFill } from "react-icons/bs";
import gifted2 from "../assets/images/gifted-2.jpeg"
import gifted3 from "../assets/images/gifted-3.jpeg"
import gifted4 from "../assets/images/gifted-4.jpeg"
import gifted5 from "../assets/images/gifted-5.jpeg"
import boxFlower from "../assets/images/BoxFlower.png"
import quadroVidro from "../assets/images/MiniQuadroDeVidro.png"
import FoodBox from "../assets/images/FoodBox.png"
import BuqueDeChocolate from "../assets/images/BuqueDeChocolate.png"


//Imagens array de nossos produtos
const imagens = [
        gifted5,
        gifted2,
        gifted3,
        gifted4, 

];


//Array de porque nos escolher
const whyUsData = [
        {
            icon: <BsStars size={80} className="text-yellow-500" />,
            title: "100% Personalizado",
            description:
                "Cada criação é única e feita especialmente para você, respeitando suas preferências e estilo.",
        },
        {
            icon: <GiCottonFlower size={80} className="text-pink-400" />,
            title: "Flores Frescas",
            description:
                "Trabalhamos apenas com flores selecionadas e da mais alta qualidade para garantir durabilidade.",
        },
        {
            icon: <TbTruckDelivery size={80} className="text-blue-400" />,
            title: "Entrega Rápida",
            description:
                "Entregamos no horário combinado para que seu presente chegue no momento perfeito.",
        },
        {
            icon: <BsFillHeartFill size={80} className="text-[#FF0000]" />,
            title: "Feito com Amor",
            description:
                "Cada detalhe é pensado com carinho para expressar seus sentimentos da melhor forma.",
        },
    ];

//Primeiro Catalogo de produtos no home page
const firstCatalog = [
    {
        title: "Box Flower",
        description: "Um buquê vibrante com flores frescas da estação.",
        price: "4.500MT",
        img: boxFlower, quadroVidro,
    },
    {
        title: "Quadros de vidro",
        description: "Um buquê vibrante com flores frescas da estação.",
        price: "4.500MT",
        img: quadroVidro,
    },
    {
        title: "Food Box",
        description: "Um buquê vibrante com flores frescas da estação.",
        price: "4.500MT",
        img: FoodBox,
    },
    {
        title: "Buque de Chocolate",
        description: "Um buquê vibrante com flores frescas da estação.",
        price: "4.500MT",
        img: BuqueDeChocolate,
    },

    
]


export { imagens, whyUsData, firstCatalog };
