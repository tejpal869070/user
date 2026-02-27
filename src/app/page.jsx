import { Suspense } from "react";

//internal import
import Banner from "@components/banner/Banner";
import CardTwo from "@components/cta-card/CardTwo";
import OfferCard from "@components/offer/OfferCard";
import StickyCart from "@components/cart/StickyCart";
import ProductCard from "@components/product/ProductCard";
import MainCarousel from "@components/carousel/MainCarousel";
import CMSkeletonTwo from "@components/preloader/CMSkeleton";
import FeatureCategory from "@components/category/FeatureCategory";
import { getShowingStoreProducts } from "@services/ProductServices";
import { getShowingAttributes } from "@services/AttributeServices";
import img1 from "../images/Neutral Simple Skincare Routine Infographic.png";
import { FaStar, FaRegStar, FaCheck } from "react-icons/fa";
import product1 from "../images/6.png";
import product2 from "../images/7.png";
import product3 from "../images/8.png";
import product4 from "../images/9.png";

import icon1 from "../images/11.png";
import icon2 from "../images/12.png";
import icon3 from "../images/13.png";
import icon4 from "../images/14.png";

import banner1 from "../images/1.png";
import banner2 from "../images/2.png";
import banner3 from "../images/3.png";
import banner4 from "../images/4.png";

import combobanner from "../images/Brown Modern Fashion Sale Poster.png";

import {
  getGlobalSetting,
  getStoreCustomizationSetting,
} from "@services/SettingServices";
import DiscountedCard from "@components/product/DiscountedCard";
import Image from "next/image";

const Home = async () => {
  const { attributes } = await getShowingAttributes();
  const { storeCustomizationSetting, error: storeCustomizationError } =
    await getStoreCustomizationSetting();
  const { popularProducts, discountedProducts, error } =
    await getShowingStoreProducts({
      category: "",
      title: "",
    });

  const { globalSetting } = await getGlobalSetting();
  const currency = globalSetting?.default_currency || "$";

  // console.log("storeCustomizationSetting", storeCustomizationSetting);

  const products = [
    {
      id: 1,
      title: "Best Selling",
      name: "Red Vine Face Serum for glass skin!",
      price: 349,
      oldPrice: 699,
      image: product1,
      description: "Glowing, Brighter Skin in 5 Days*",
      rating: 4,
    },
    {
      id: 2,
      title: "Adidas",
      name: "Korean Rice Water Hydra Glow Gel Face Wash",
      price: 248,
      oldPrice: 499,
      image: product2,
      description: "Glowing, Brighter Skin in 5 Days*",
      rating: 4,
    },
    {
      id: 3,
      title: "Puma",
      name: "Korean Aloe Cooling Fluid Sunscreen SPF 50+ PA++++",
      price: 299,
      oldPrice: 699,
      image: product3,
      description: "Glowing, Brighter Skin in 5 Days*",
      rating: 4,
    },
    {
      id: 4,
      title: "Reebok",
      name: "Korean Rice Water Hydra Glow Moisturizer",
      price: 219,
      oldPrice: 549,
      image: product4,
      description: "Glowing, Brighter Skin in 5 Days*",
      rating: 4,
    },
  ];

  const features = [
    {
      title: "Clinically Tested",
      bg: "bg-indigo-50 group-hover:bg-indigo-600",
      stroke: "stroke-indigo-600 group-hover:stroke-white",
      image: icon1,
    },
    {
      title: "AYUSH Approved",
      bg: "bg-green-50 group-hover:bg-green-600",
      stroke: "stroke-green-600 group-hover:stroke-white",
      image: icon2,
    },
    {
      title: "Toxin Free",
      bg: "bg-yellow-50 group-hover:bg-yellow-600",
      stroke: "stroke-yellow-600 group-hover:stroke-white",
      image: icon3,
    },
    {
      title: "Ethically Made",
      bg: "bg-red-50 group-hover:bg-red-600",
      stroke: "stroke-red-600 group-hover:stroke-white",
      image: icon4,
    },
  ];

  const videos = [
    { id: 2, src: "/video/2.mp4" },
    { id: 4, src: "/video/4.mp4" },
    { id: 6, src: "/video/6.mp4" },
    { id: 3, src: "/video/3.mp4" },
    { id: 1, src: "/video/7.mp4" },
    { id: 5, src: "/video/5.mp4" },
  ];

  return (
    <div className="min-h-screen  bg-[#fffaf0] relative  max-w-[590px] m-auto" >
      {/* sticky cart section */}
      <StickyCart currency={currency} />

      <div className="bg-white dark:bg-zinc-900">
        <div className="mx-auto  max-w-screen-2xl   sm:px-10">
          <div className="flex w-full">
            {/* Home page main carousel */}
            <div className="flex-shrink-0 xl:pr-6 lg:block w-full  ">
              <Suspense fallback={<p>Loading carousel...</p>}>
                <MainCarousel />
              </Suspense>
            </div>
            {/* Coupon Offer Card */}
            {/* <div className="w-full hidden lg:flex ">
              <Suspense fallback={<p>Loading coupons...</p>}>
                <OfferCard />
              </Suspense>
            </div> */}
          </div>

          {/* Banner */}
          <div className="bg-orange-100 p-4 lg:px-10 lg:py-6 rounded-lg mt-6 dark:bg-slate-600 hidden lg:block">
            <Banner storeCustomizationSetting={storeCustomizationSetting} />
          </div>
        </div>
      </div>

      <section className="py-10">
        <div className="mx-auto max-w-7xl   sm:px-6 lg:px-8">
          <div className="flex  flex-row justify-around   lg:justify-between">
            {features.map((item, index) => (
              <div
                key={index}
                className="relative  text-center max-md:max-w-sm max-md:mx-auto group "
              >
                <div
                  className={`${item.bg} rounded-full flex justify-center items-center mb-4 mx-auto cursor-pointer transition-all duration-500 w-16 h-16 `}
                >
                  <Image src={item.image} className="w-full" alt="icon" />
                </div>

                <h4 className="text-base font-bold text-gray-900 capitalize text-xs">
                  {item.title.split(" ").map((word, index) => (
                    <span key={index}>
                      {word}
                      <br />
                    </span>
                  ))}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* videos */}
      <section className="w-full ">
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-4 px-2">
            {videos.map((video) => (
              <div
                key={video.id}
                className="
            flex-shrink-0
            w-[40%]  
            sm:w-[40%]
            md:w-[25%]
            lg:w-[16%]
            aspect-[9/16]
            rounded-xl
            overflow-hidden
            shadow-md
            bg-black
          "
              >
                <video
                  src={video.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* product card  */}
      <section
        id="Projects"
        className="max-w-7xl mx-auto px-2 grid grid-cols-1 gap-8 mt-8 mb-4"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white/90  border border-gray-700 backdrop-blur-md shadow-md 
                  rounded-2xl overflow-hidden 
                 transition duration-500 hover:shadow-2xl hover:-translate-y-2"
          >
            <div className="flex flex-row">
              {/* Image Section */}
              <div className="w-2/5 p-2 relative">
                {/* Discount Badge */}
                <span className="absolute top-3 left-3 bg-red-400 text-white text-xs px-3 py-1 rounded-full shadow-md">
                  New Launch
                </span>

                <Image
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover rounded-lg
                       transition duration-500 hover:scale-105"
                />
              </div>

              {/* Content Section */}
              <div className="w-3/5 px-2 py-2 flex flex-col justify-between">
                <div>
                  {/* Product Name */}
                  <h2 className="text-xl font-bold text-gray-800 capitalize leading-tight">
                    {product.name}
                  </h2>

                  {/* Description */}
                  {/* <p className="text-emerald-600 mt-1 text-sm">
                    {product.description}
                  </p> */}

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, index) =>
                      index < product.rating ? (
                        <FaStar
                          key={index}
                          className="text-yellow-400 text-base"
                        />
                      ) : (
                        <FaRegStar
                          key={index}
                          className="text-gray-300 text-base"
                        />
                      ),
                    )}
                    <span className="text-sm text-gray-500 ml-2">
                      ( 214 Reviews )
                    </span>
                  </div>

                  {/* Micro Benefits */}
                  <ul className="mt-4 space-y-1 text-sm text-gray-600">
                    <li>✔ Brightens Skin</li>
                    <li>✔ Reduces Dark Spots</li>
                    <li>✔ Boosts Natural Glow</li>
                  </ul>

                  {/* Price Section */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl font-extrabold text-emerald-600 tracking-tight">
                        ₹{product.price}
                      </span>
                      <del className="text-gray-400 text-xs -mt-1">
                        ₹{product.oldPrice}
                      </del>{" "}
                      <span className="text-xs text-white bg-emerald-600 px-2 py-0.5 rounded-full  ">
                        {Math.round(
                          ((product.oldPrice - product.price) /
                            product.oldPrice) *
                            100,
                        )}
                        % OFF
                      </span>
                    </div>
                    <div className=" w-full relative">
                      <button
                        className="w-full bg-gradient-to-r from-gray-900 to-gray-800 
                         hover:from-emerald-600 hover:to-emerald-500
                         text-white px-8 py-3 rounded-xl font-semibold 
                         tracking-wide transition duration-300 
                         shadow-lg hover:shadow-2xl active:scale-95"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="px-2 m-auto  rounded-md mb-8">
        <Image
          src={combobanner}
          alt="banner1"
          className="rounded-t-md shadow-lg border border-gray-500"
        />
        <button
          className=" rounded-b-md w-full bg-gradient-to-r from-gray-900 to-gray-800 
                         hover:from-emerald-600 hover:to-emerald-500
                         text-white px-8 py-3  font-semibold 
                         tracking-wide transition duration-300 
                         shadow-lg hover:shadow-2xl active:scale-95"
        >
          Add to cart & save ₹200
        </button>
      </div>

      <div>
        <Image
          src={banner1}
          alt="banner"
          className="w-[95%] m-auto rounded-md mb-4 shadow"
        />
        <Image
          src={banner2}
          alt="banner"
          className="w-[95%] m-auto rounded-md mb-4 shadow"
        />
        <Image
          src={banner3}
          alt="banner"
          className="w-[95%] m-auto rounded-md mb-4 shadow"
        />
        <Image
          src={banner4}
          alt="banner"
          className="w-[95%] m-auto rounded-md mb-4 shadow"
        />
      </div>

      <Image
        src={img1}
        alt="Banner Image"
        width={1200}
        height={400}
        className=""
      />

      {/* feature category's */}
      {storeCustomizationSetting?.home?.featured_status && (
        <div className="bg-gray-100 dark:bg-zinc-800 lg:py-16 py-10">
          <div className="mx-auto max-w-screen-2xl px-3 sm:px-10">
            <div className="mb-10 flex justify-center">
              <div className="text-center w-full lg:w-2/5">
                <h2 className="text-xl lg:text-2xl mb-2 font-semibold">
                  <CMSkeletonTwo
                    count={1}
                    height={30}
                    loading={false}
                    error={storeCustomizationError}
                    data={storeCustomizationSetting?.home?.feature_title}
                  />
                </h2>
                <p className="text-base text-gray-600 dark:text-gray-400 leading-6">
                  <CMSkeletonTwo
                    count={4}
                    height={10}
                    loading={false}
                    error={storeCustomizationError}
                    data={storeCustomizationSetting?.home?.feature_description}
                  />
                </p>
              </div>
            </div>

            <Suspense fallback={<p>Loading feature category...</p>}>
              <FeatureCategory />
            </Suspense>
          </div>
        </div>
      )}

      {/* popular products */}
      {storeCustomizationSetting?.home?.popular_products_status && (
        <div className="bg-gray-50 dark:bg-zinc-900 lg:py-16 py-10 mx-auto max-w-screen-2xl px-3 sm:px-10">
          <div className="mb-10 flex justify-center">
            <div className="text-center w-full lg:w-2/5">
              <h2 className="text-xl lg:text-2xl mb-2  font-semibold">
                <CMSkeletonTwo
                  count={1}
                  height={30}
                  loading={false}
                  error={storeCustomizationError}
                  data={storeCustomizationSetting?.home?.popular_title}
                />
              </h2>
              <p className="text-base font-sans text-gray-600 dark:text-gray-400 leading-6">
                <CMSkeletonTwo
                  count={5}
                  height={10}
                  loading={false}
                  error={storeCustomizationError}
                  data={storeCustomizationSetting?.home?.popular_description}
                />
              </p>
            </div>
          </div>
          <div className="flex">
            <div className="w-full">
              {error ? (
                <CMSkeletonTwo
                  count={20}
                  height={20}
                  error={error}
                  loading={false}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-6 gap-2 md:gap-3 lg:gap-3">
                  {popularProducts
                    ?.slice(
                      0,
                      storeCustomizationSetting?.home
                        ?.latest_discount_product_limit,
                    )
                    .map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                        attributes={attributes}
                        currency={currency}
                      />
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* promotional banner card */}
      {storeCustomizationSetting?.home?.delivery_status && (
        <div className="block mx-auto max-w-screen-2xl">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-10">
            <div className="lg:p-16 p-6 bg-emerald-500 shadow-sm border text-black rounded-lg">
              <CardTwo />
            </div>
          </div>
        </div>
      )}

      {/* discounted products */}
      {storeCustomizationSetting?.home?.discount_product_status &&
        discountedProducts?.length > 0 && (
          <div
            id="discount"
            className="bg-gray-50 dark:bg-zinc-800 lg:py-16 py-10 mx-auto max-w-screen-2xl px-3 sm:px-10"
          >
            <div className="mb-10 flex justify-center">
              <div className="text-center w-full lg:w-2/5">
                <h2 className="text-xl lg:text-2xl mb-2  font-semibold">
                  <CMSkeletonTwo
                    count={1}
                    height={30}
                    loading={false}
                    error={storeCustomizationError}
                    data={
                      storeCustomizationSetting?.home?.latest_discount_title
                    }
                  />
                </h2>
                <p className="text-base font-sans text-gray-600 leading-6">
                  <CMSkeletonTwo
                    count={5}
                    height={20}
                    loading={false}
                    error={storeCustomizationError}
                    data={
                      storeCustomizationSetting?.home
                        ?.latest_discount_description
                    }
                  />
                </p>
              </div>
            </div>
            <div className="flex">
              <div className="w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 2xl:grid-cols-6 gap-2 md:gap-3 lg:gap-3">
                  {discountedProducts
                    ?.slice(
                      0,
                      storeCustomizationSetting?.home?.popular_product_limit,
                    )
                    .map((product) => (
                      <DiscountedCard
                        key={product._id}
                        product={product}
                        currency={currency}
                        attributes={attributes}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
        )} 

      {/* Sticky Offer Image */}
      <div className="fixed bottom-[10%] right-0 z-50">
        <img
          src="/offer1.png"
          alt="Special Offer"
          className="w-28 md:w-36 lg:w-40 cursor-pointer hover:scale-105 transition-transform duration-300 rounded-l-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default Home;
