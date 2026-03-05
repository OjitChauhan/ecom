import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
  useGetRelatedProductsQuery,
} from "../../redux/api/productApiSlice";
import Loader from "../../components/Loader";
import Message from "../../components/Message";
import SmallProductCard from "../../components/SmallProductCard";
import {
  FaBox,
  FaClock,
  FaShoppingCart,
  FaStar,
  FaStore,
} from "react-icons/fa";
import moment from "moment";
import HeartIcon from "./HeartIcon";
import Ratings from "./Ratings";
import ProductTabs from "./ProductTabs";
import { addToCart } from "../../redux/features/cart/cartSlice";

import Sentiment from "sentiment";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const COLORS = {
  deepTeal: "#0F172A",
  vibrantAqua: "#D4AF37",
  golden: "#D4AF37",
  darkGolden: "#c4a331",
  charcoalGray: "#71717a",
  warmCream: "#F8FAFC",
  white: "#F8FAFC",
};

const sentimentAnalyzer = new Sentiment();

const ProductDetails = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const { data: product, isLoading, refetch, error } = useGetProductDetailsQuery(productId);

  const { data: relatedProducts, isLoading: loadingRelated, error: errorRelated } = useGetRelatedProductsQuery(productId);

  const { userInfo } = useSelector((state) => state.auth);

  const [createReview, { isLoading: loadingProductReview }] = useCreateReviewMutation();

  const [productReviews, setProductReviews] = useState([]);
  const [sentimentChartData, setSentimentChartData] = useState(null);
  const [sentimentSegments, setSentimentSegments] = useState(null);
  const [showChartModal, setShowChartModal] = useState(false);

  useEffect(() => {
    if (product && product.reviews && product.reviews.length > 0) {
      setProductReviews(product.reviews);

      // Analyze sentiments on comment text
      const sentimentScores = product.reviews.map(r => {
        const text = r.comment || "";
        return sentimentAnalyzer.analyze(text).score;
      });

      // Define bins for score distribution (5 bins)
      const bins = [0, 0, 0, 0, 0]; // Negative, Slightly Negative, Neutral, Slightly Positive, Positive
      sentimentScores.forEach(score => {
        if (score < -1) bins[0]++;
        else if (score >= -1 && score < 0) bins[1]++;
        else if (score === 0) bins[2]++;
        else if (score > 0 && score <= 1) bins[3]++;
        else bins[4]++;
      });

      const labels = [
        "Negative (< -1)",
        "Slightly Negative (-1 to 0)",
        "Neutral (0)",
        "Slightly Positive (0 to 1)",
        "Positive (> 1)",
      ];

      setSentimentChartData({
        labels,
        datasets: [
          {
            label: "Sentiment Score Distribution",
            backgroundColor: COLORS.vibrantAqua,
            borderColor: COLORS.deepTeal,
            borderWidth: 1,
            data: bins,
          }
        ]
      });

      setSentimentSegments({
        Negative: bins[0],
        "Slightly Negative": bins[1],
        Neutral: bins[2],
        "Slightly Positive": bins[3],
        Positive: bins[4],
      });
    }
  }, [product]);

  const submitHandler = async e => {
    e.preventDefault();
    try {
      await createReview({ productId, rating, comment }).unwrap();
      refetch();
      toast.success("Review created successfully");
      setRating(0);
      setComment("");
    } catch (error) {
      toast.error(error?.data || error.message);
    }
  };

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/cart");
  };

  return (
    <>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 text-zinc-100">
        <Link to="/" className="text-zinc-500 hover:text-secondary dark:text-zinc-400 dark:hover:text-secondary font-medium transition-colors inline-block mb-8 flex items-center gap-2">
          ← Go Back
        </Link>

        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant="danger">{error?.data?.message || error.message}</Message>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 lg:gap-16 bg-background dark:bg-primary p-6 sm:p-10 transition-colors"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-xl p-2 sm:p-6 w-full max-w-sm sm:max-w-md bg-white dark:bg-[#0c1222] border border-zinc-100 dark:border-zinc-800 flex-shrink-0"
              >
                <img src={product.image} alt={product.name} className="w-full rounded-lg object-contain mix-blend-multiply dark:mix-blend-normal" />
                <div className="absolute top-4 right-4">
                  <HeartIcon product={product} />
                </div>
              </motion.div>

              <div className="flex flex-col justify-between w-full lg:max-w-xl text-textPrimary dark:text-background">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-center lg:text-left tracking-tight">
                  {product.name}
                </h2>

                <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mb-8 text-center lg:text-left leading-relaxed max-w-prose">
                  {product.description}
                </p>

                <span className="text-4xl sm:text-5xl font-black text-secondary dark:text-secondary mb-8 text-center lg:text-left tracking-tight">
                  ${product.price}
                </span>

                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm font-medium text-textPrimary dark:text-zinc-300 mb-8 p-6 bg-white dark:bg-[#0c1222] rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <div className="flex flex-col gap-3">
                    <span className="flex items-center gap-3">
                      <FaStore className="text-zinc-400" /> {product.brand}
                    </span>
                    <span className="flex items-center gap-3">
                      <FaClock className="text-zinc-400" /> Added: {moment(product.createAt).fromNow()}
                    </span>
                    <span className="flex items-center gap-3">
                      <FaStar className="text-zinc-400" /> Reviews: {product.numReviews}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <span className="flex items-center gap-3">
                      <FaStar className="text-zinc-400" /> Rating: {product.rating.toFixed(1)}
                    </span>
                    <span className="flex items-center gap-3">
                      <FaShoppingCart className="text-zinc-400" /> Quantity: {product.quantity}
                    </span>
                    <span className="flex items-center gap-3">
                      <FaBox className="text-zinc-400" /> In Stock: {product.countInStock}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                  <Ratings value={product.rating} text={`${product.numReviews} reviews`} />
                  {product.countInStock > 0 && (
                    <select
                      value={qty}
                      onChange={e => setQty(Number(e.target.value))}
                      className="p-3 w-full sm:w-[5rem] rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-black dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors"
                    >
                      {[...Array(product.countInStock).keys()].map(x => (
                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                      ))}
                    </select>
                  )}
                  <button
                    onClick={addToCartHandler}
                    disabled={product.countInStock === 0}
                    className={`w-full sm:flex-1 py-3.5 px-8 rounded-lg font-bold text-base transition-colors ${product.countInStock === 0
                      ? "bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
                      : "bg-textPrimary text-background hover:bg-black dark:bg-secondary dark:hover:bg-yellow-400 dark:text-primary shadow-sm"
                      }`}
                  >
                    Add To Cart
                  </button>
                </div>

                <div className="text-center lg:text-left">
                  {sentimentChartData && (
                    <button
                      onClick={() => setShowChartModal(true)}
                      className="text-sm font-medium text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-secondary underline underline-offset-4 transition-colors"
                    >
                      Show Sentiment Chart
                    </button>
                  )}
                </div>
              </div>
            </div>

            {showChartModal && (
              <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 p-4" onClick={() => setShowChartModal(false)}>
                <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  className="rounded-2xl p-8 shadow-2xl relative max-w-xl w-full bg-background dark:bg-primary border border-zinc-200 dark:border-zinc-800"
                  onClick={e => e.stopPropagation()}
                >
                  <button
                    className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                    onClick={() => setShowChartModal(false)}
                    aria-label="Close chart modal"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                  <h3 className="text-xl font-bold mb-6 text-textPrimary dark:text-background">
                    Sentiment Score Distribution
                  </h3>
                  <Bar
                    data={sentimentChartData}
                    options={{
                      responsive: true,
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: { stepSize: 1 }
                        }
                      },
                      plugins: { legend: { display: false } }
                    }}
                  />
                </motion.div>
              </div>
            )}

            <div className="mt-10">
              <ProductTabs
                loadingProductReview={loadingProductReview}
                userInfo={userInfo}
                submitHandler={submitHandler}
                rating={rating}
                setRating={setRating}
                comment={comment}
                setComment={setComment}
                product={product}
              />

              {sentimentSegments && (
                <div className="mt-8 p-6 rounded-xl bg-white dark:bg-[#0c1222] border border-zinc-200 dark:border-zinc-800">
                  <h4 className="text-lg font-bold mb-3 text-textPrimary dark:text-background">Review Sentiment</h4>
                  <ul className="list-disc list-inside text-sm" style={{ color: COLORS.charcoalGray }}>
                    {Object.entries(sentimentSegments).map(([segment, count]) => (
                      <li key={segment}>
                        {segment}: {count} review{count !== 1 ? "s" : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 border-dashed">
                <h3 className="text-2xl font-bold mb-8 text-textPrimary dark:text-background tracking-tight">Related Products</h3>
                {loadingRelated ? (
                  <Loader />
                ) : errorRelated ? (
                  <Message variant="danger">{errorRelated?.data?.message || errorRelated.message}</Message>
                ) : (
                  <div className="flex flex-wrap gap-4 justify-start">
                    {relatedProducts?.map((p) => (
                      <SmallProductCard key={p._id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
};

export default ProductDetails;
