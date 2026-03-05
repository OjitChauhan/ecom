import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetProductsQuery, useGetRecommendationsQuery } from "../redux/api/productApiSlice";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import Message from "../components/Message";
import Header from "../components/Header";

import SmallProductCard from "../components/SmallProductCard";

const Home = () => {
  const { keyword = "" } = useParams();
  const { data, isLoading, isError } = useGetProductsQuery({ keyword });

  React.useEffect(() => {
    console.log("Keyword:", keyword);
    console.log("API response data:", data);
  }, [keyword, data]);

  // Determine actual product list based on API response shape
  const productsList = React.useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    return data.products || [];
  }, [data]);

  // Get favorites from Redux
  const favorites = useSelector((state) => state.favorites) || [];
  const favoriteIds = favorites.map((f) => f._id);

  // Fetch recommendations
  const { data: recommendations, isLoading: loadingRec } = useGetRecommendationsQuery(favoriteIds);

  // Use client-side filtering ONLY for search results, otherwise fallback to API recommendations
  const recommendedProducts = React.useMemo(() => {
    if (keyword) {
      if (!productsList) return [];
      return productsList
        .filter(
          (p) =>
            p.name.toLowerCase().includes(keyword.toLowerCase()) ||
            p.description.toLowerCase().includes(keyword.toLowerCase())
        )
        .slice(0, 10);
    }

    return recommendations || [];
  }, [productsList, keyword, recommendations]);

  return (
    <>
      {!keyword && <Header />}

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <Message variant="danger">
          {isError?.data?.message || isError.error}
        </Message>
      ) : (
        <main className="px-4 sm:px-6 md:px-12 xl:px-[12rem] py-8 sm:py-16 min-h-screen bg-background dark:bg-primary text-textPrimary dark:text-background overflow-y-auto transition-colors duration-300">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 px-2">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl font-extrabold text-black dark:text-white tracking-tight"
            >
              <span className="text-secondary">Special</span> Products
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-medium text-background bg-textPrimary hover:bg-black dark:bg-secondary dark:hover:bg-yellow-400 dark:text-primary transition-colors gap-2 shadow-sm"
              >
                Shop Collection
                <span className="text-lg leading-none transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </motion.div>
          </div>


          {/* Product Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6 pb-12"
          >
            {productsList.map((product) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <SmallProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          {/* Recommended Section */}
          <section className="mt-8 border-t border-zinc-100 dark:border-zinc-800 pt-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-4xl font-extrabold mb-10 text-black dark:text-white tracking-tight"
            >
              Recommended for <span className="text-zinc-500 dark:text-zinc-400">{keyword ? keyword : "You"}</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1, duration: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6"
            >
              {loadingRec ? (
                <Loader />
              ) : recommendedProducts.length === 0 ? (
                <p className="text-zinc-400/80 text-sm sm:text-base italic">
                  No recommendations found for your search.
                </p>
              ) : (
                recommendedProducts.map((product) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    <SmallProductCard product={product} />
                  </motion.div>
                ))
              )}
            </motion.div>
          </section>
        </main>
      )}
    </>
  );
};

export default Home;
