import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const SmallProductCard = ({ product }) => (
    <div className="group relative w-[160px] sm:w-[200px] md:w-[220px] bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-transparent hover:border-gray-100">
        {/* Image Container */}
        <div className="relative w-full h-36 sm:h-44 bg-gray-50 flex items-center justify-center p-4 overflow-hidden">
            <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay Button (Desktop) */}
            <Link
                to={`/product/${product._id}`}
                className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            >
                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm shadow-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Detail
                </span>
            </Link>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 flex flex-col gap-2 flex-grow">
            {/* Category Tag */}
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                {product.brand}
            </span>

            {/* Title */}
            <Link to={`/product/${product._id}`}>
                <h3 className="text-sm sm:text-base font-bold text-gray-800 leading-tight line-clamp-2 group-hover:text-[#3CBEAC] transition-colors">
                    {product.name}
                </h3>
            </Link>

            {/* Price & Action */}
            <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-sm sm:text-lg font-extrabold text-[#EFAF76]">
                    ${product.price}
                </span>

                {/* Mobile-friendly link wrapper opacity handled by group */}
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#3CBEAC] group-hover:text-white transition-colors duration-300">
                    <span className="text-lg">→</span>
                </div>
            </div>
        </div>
    </div>
);

export default SmallProductCard;
