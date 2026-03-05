import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

const SmallProductCard = ({ product }) => (
    <div className="group relative w-[160px] sm:w-[200px] md:w-[220px] bg-white dark:bg-[#0c1222] rounded-lg shadow-sm hover:shadow-md dark:shadow-none transition-all duration-300 flex flex-col overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-textPrimary dark:hover:border-secondary">
        {/* Image Container */}
        <div className="relative w-full h-36 sm:h-44 bg-zinc-50 dark:bg-[#080d1a] flex items-center justify-center p-4 overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
            <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay Button (Desktop) */}
            <Link
                to={`/product/${product._id}`}
                className="absolute inset-0 bg-black/5 dark:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            >
                <span className="bg-textPrimary text-background dark:bg-secondary dark:text-primary border border-transparent px-4 py-2 rounded-md font-semibold text-xs transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                    View Detail
                </span>
            </Link>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col gap-2 flex-grow">
            {/* Category Tag */}
            <span className="text-[10px] uppercase font-bold text-zinc-500 dark:text-zinc-400 tracking-wider">
                {product.brand}
            </span>

            {/* Title */}
            <Link to={`/product/${product._id}`}>
                <h3 className="text-sm sm:text-base font-bold text-textPrimary dark:text-background leading-tight line-clamp-2 hover:underline decoration-zinc-300 dark:decoration-zinc-600 hover:text-secondary dark:hover:text-secondary underline-offset-4 transition-colors">
                    {product.name}
                </h3>
            </Link>

            {/* Price & Action */}
            <div className="mt-auto flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-sm sm:text-lg font-bold text-textPrimary dark:text-secondary">
                    ${product.price}
                </span>

                <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-primary border border-transparent dark:border-zinc-700 flex items-center justify-center text-zinc-600 dark:text-secondary group-hover:bg-textPrimary group-hover:text-background dark:group-hover:bg-secondary dark:group-hover:text-primary transition-colors duration-200">
                    <span className="text-lg leading-none transform group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
            </div>
        </div>
    </div>
);

export default SmallProductCard;
