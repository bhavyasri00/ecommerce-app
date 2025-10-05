import React from "react";
import { Helmet } from "react-helmet";
import HeroSection from "./HeroSection";
import CategorySection from "./CategorySection";
import NewArrivals from "./NewArrivals";
import PopularItems from "./PopularItems";
import ServiceFeatures from "./ServiceFeatures";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>
          StoreOne Fashion - 50% Off Clothing & Shoes | Premium Fashion Store
        </title>
        <meta
          name="description"
          content="Shop premium fashion at StoreOne with 50% off clothing and shoes. Discover new arrivals, popular items, shirts, jackets, pants and accessories with competitive pricing and fast delivery."
        />
        <meta
          property="og:title"
          content="StoreOne Fashion - 50% Off Clothing & Shoes | Premium Fashion Store"
        />
        <meta
          property="og:description"
          content="Shop premium fashion at StoreOne with 50% off clothing and shoes. Discover new arrivals, popular items, shirts, jackets, pants and accessories with competitive pricing and fast delivery."
        />
      </Helmet>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <CategorySection />
        <NewArrivals />
        <PopularItems />
        <ServiceFeatures />
      </div>
    </>
  );
};

export default Home;
