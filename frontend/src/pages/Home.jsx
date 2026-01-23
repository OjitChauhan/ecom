import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetProductsQuery, useGetRecommendationsQuery } from "../redux/api/productApiSlice";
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
        <main className="px-3 sm:px-5 md:px-10 xl:px-[10rem] py-6 sm:py-10 min-h-screen bg-[#FAF7F6] overflow-y-auto">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 px-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#285570] to-[#3CBEAC]">
              Special Products
            </h1>
            <Link
              to="/shop"
              className="bg-[#285570] text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-blue-900/20 hover:bg-[#1f4258] transition-all hover:scale-105 active:scale-95"
            >
              Shop Collection
            </Link>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6 pb-12">
            {productsList.map((product) => (
              <SmallProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* Recommended Section */}
          <section className="mt-6 border-t border-gray-100 pt-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-gray-800">
              Recommended for <span className="text-[#3CBEAC]">{keyword ? keyword : "You"}</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
              {loadingRec ? (
                <Loader />
              ) : recommendedProducts.length === 0 ? (
                <p className="text-[#285570] text-sm sm:text-base">
                  No recommendations found for your search.
                </p>
              ) : (
                recommendedProducts.map((product) => (
                  <SmallProductCard key={product._id} product={product} />
                ))
              )}
            </div>
          </section>
        </main>
      )}
    </>
  );
};

export default Home;
