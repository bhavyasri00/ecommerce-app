import React, { useState } from "react";
import { useCart } from "../../context/CartContext";

const PopularItems = () => {
  const { addToCart } = useCart();
  const [showPopup, setShowPopup] = useState(false);

  const popularProducts = [
    {
      id: 1,
      name: "Vans Magenta",
      price: "$ 75.00",
      originalPrice: "$ 80.00",
      image: "/images/img_frame_9_11.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: true,
    },
    {
      id: 2,
      name: "Tosca Plain Shirt",
      price: "$ 25.00",
      image: "/images/img_frame_9_12.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: false,
    },
    {
      id: 3,
      name: "White Eagle Shirt",
      price: "$ 20.99",
      originalPrice: "$ 29.99",
      image: "/images/img_frame_9_13.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: false,
    },
    {
      id: 4,
      name: "Plain White Hat",
      price: "$ 55.00",
      image: "/images/img_frame_9_14.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: true,
    },
    {
      id: 5,
      name: "Always Inspiring Shirt",
      price: "$ 15.00",
      originalPrice: "$ 20.00",
      image: "/images/img_frame_9_15.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: false,
    },
    {
      id: 6,
      name: "Cowboy Hat",
      price: "$ 125.00",
      image: "/images/img_frame_9_16.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: false,
    },
    {
      id: 7,
      name: "Hardly Yellow Shirt",
      price: "$ 30.00",
      originalPrice: "$ 39.00",
      image: "/images/img_frame_9_17.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: false,
    },
    {
      id: 8,
      name: "White Hoodie",
      price: "$ 22.00",
      image: "/images/img_frame_9_18.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: true,
    },
    {
      id: 9,
      name: "Dark Denim Jeans",
      price: "$ 30.00",
      originalPrice: "$ 35.00",
      image: "/images/img_frame_9_19.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: true,
      isFavorite: false,
    },
    {
      id: 10,
      name: "North Face Polar Jacket",
      price: "$ 124.00",
      image: "/images/img_frame_9_20.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: false,
    },
    {
      id: 11,
      name: "Long Sleeve Black Shirt",
      price: "$ 90.00",
      originalPrice: "$ 109.00",
      image: "/images/img_frame_9_21.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: false,
    },
    {
      id: 12,
      name: "Leather Bag",
      price: "$ 400.00",
      image: "/images/img_frame_9_22.png",
      rating: 4.5,
      reviews: 60,
      hasFlashSale: false,
      isFavorite: true,
    },
  ];

  const renderStars = (rating) => {
    return [...Array(5)]?.map((_, index) => (
      <img
        key={index}
        src={
          index < Math.floor(rating)
            ? "/images/img_frame_26086777.svg"
            : "/images/img_frame_26086777_blue_gray_100.svg"
        }
        alt="Star"
        className="w-[10px] h-[10px]"
      />
    ));
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <section className="w-full bg-white py-8 sm:py-12 relative">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[124px]">
        <div className="flex flex-col gap-[22px]">
          {/* Section Header */}
          <h2 className="text-[24px] sm:text-[30px] md:text-[36px] font-bold leading-[30px] sm:leading-[38px] md:leading-[46px] text-[#000000] font-['Plus_Jakarta_Sans']">
            Most Popular
          </h2>
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {popularProducts?.map((product) => (
              <div
                key={product?.id}
                className="bg-white border border-[#cbcbcb] rounded-[16px] p-[10px] hover:shadow-lg transition-shadow duration-300"
              >
                {/* Product Image Container */}
                <div className="relative w-full h-[200px] sm:h-[240px] md:h-[294px] mb-[14px]">
                  <img
                    src={product?.image}
                    alt={product?.name}
                    className="w-full h-full object-cover rounded-[12px]"
                  />
                  {/* Flash Sale Badge */}
                  {product?.hasFlashSale && (
                    <div className="absolute top-[14px] left-[12px]">
                      <span className="bg-[#000000] text-white text-[14px] sm:text-[16px] font-medium leading-[18px] sm:leading-[21px] font-['Plus_Jakarta_Sans'] px-[10px] py-[2px] rounded-[14px]">
                        Flash Sale
                      </span>
                    </div>
                  )}
                  {/* Favorite Button */}
                  <button className="absolute top-[14px] right-[12px] bg-white rounded-[14px] p-[6px] shadow-[-2px_2px_10px_#0000003f] hover:bg-gray-50 transition-colors duration-200">
                    <img
                      src={
                        product?.isFavorite
                          ? "/images/img_favorite.svg"
                          : "/images/img_search_black_900.svg"
                      }
                      alt={
                        product?.isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                      className="w-[16px] h-[16px]"
                    />
                  </button>
                </div>
                {/* Product Info */}
                <div className="flex flex-col gap-[14px] px-[4px] mb-[10px]">
                  {/* Product Name and Rating */}
                  <div className="flex flex-col gap-[2px] sm:gap-[14px]">
                    <h3 className="text-[14px] sm:text-[16px] font-medium leading-[18px] sm:leading-[21px] text-[#000000] font-['Plus_Jakarta_Sans']">
                      {product?.name}
                    </h3>
                    {product?.rating && (
                      <div className="flex items-center gap-[4px]">
                        <div className="flex gap-[4px]">
                          {renderStars(product?.rating)}
                        </div>
                        <span className="text-[8px] font-medium leading-[11px] text-[#8e8e93] font-['Plus_Jakarta_Sans'] ml-[2px]">
                          {product?.rating} ({product?.reviews} Review)
                        </span>
                      </div>
                    )}
                  </div>
                  {/* Price */}
                  <div className="flex items-center gap-[6px]">
                    <span className="text-[14px] sm:text-[16px] font-bold leading-[18px] sm:leading-[21px] text-[#000000] font-['Plus_Jakarta_Sans']">
                      {product?.price}
                    </span>
                    {product?.originalPrice && (
                      <span className="text-[10px] sm:text-[12px] font-medium leading-[13px] sm:leading-[16px] text-[#5da96a] font-['Plus_Jakarta_Sans'] line-through self-end">
                        {product?.originalPrice}
                      </span>
                    )}
                  </div>
                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-2 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-['Plus_Jakarta_Sans'] font-semibold transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          {showPopup && (
            <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50">
              Item is added to cart successfully
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PopularItems;
