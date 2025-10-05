import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } =
    useCart();

  const [deliveryMethod, setDeliveryMethod] = React.useState("delivery");

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, parseInt(newQuantity));
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const totalPrice = getTotalPrice();

  return (
    <>
      <Helmet>
        <title>Shopping Cart - StoreOne</title>
        <meta
          name="description"
          content="View and manage your shopping cart at StoreOne."
        />
      </Helmet>

      <div className="py-8">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900 font-['Plus_Jakarta_Sans']">
                Order Details
              </h1>
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-['Plus_Jakarta_Sans']"
                >
                  Clear Cart
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">
                  ✓
                </div>
                <span className="text-green-600 font-semibold">Cart</span>
              </div>
              <div className="flex-1 h-1 bg-gray-300 rounded"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-green-500 text-green-500 flex items-center justify-center font-bold">
                  2
                </div>
                <span className="text-green-600 font-semibold">Checkout</span>
              </div>
              <div className="flex-1 h-1 bg-gray-300 rounded"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-gray-300 text-gray-300 flex items-center justify-center font-bold">
                  3
                </div>
                <span className="text-gray-400 font-semibold">Pay</span>
              </div>
            </div>

            {/* Delivery / Pick Up Toggle */}
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setDeliveryMethod("delivery")}
                className={`px-4 py-2 rounded-full font-semibold ${
                  deliveryMethod === "delivery"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Delivery
              </button>
              <button
                onClick={() => setDeliveryMethod("pickup")}
                className={`px-4 py-2 rounded-full font-semibold ${
                  deliveryMethod === "pickup"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Pick Up
              </button>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Section: Shipping Address and Method + Cart Items */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                {/* Shipping Address and Shipping Method */}
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Shipping Address */}
                  <div className="flex-1 border border-green-300 rounded-lg p-4 bg-green-50">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900 font-['Plus_Jakarta_Sans']">
                        Shipping Address
                      </h3>
                      <div className="flex space-x-2">
                        <button className="text-green-600 font-semibold text-sm hover:underline">
                          Edit
                        </button>
                        <button className="text-red-500 font-semibold text-sm hover:underline">
                          Add New
                        </button>
                      </div>
                    </div>
                    <div className="text-gray-700 font-['Plus_Jakarta_Sans'] text-sm">
                      <p className="font-semibold text-green-700">
                        Benjamin Harrison Whitmore
                      </p>
                      <p>+1(555) 246-8097</p>
                      <p>benjamin.whitmore@example.com</p>
                      <p>
                        4567 Oakwood Heights Avenue, Building 12, Apartment 34B,
                        Riverview District, New York, NY 10001, USA
                      </p>
                    </div>
                  </div>

                  {/* Shipping Address (Second Card) */}
                  <div className="flex-1 border border-gray-300 rounded-lg p-4 bg-white">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900 font-['Plus_Jakarta_Sans']">
                        Shipping Address
                      </h3>
                      <div className="flex space-x-2">
                        <button className="text-green-600 font-semibold text-sm hover:underline">
                          Edit
                        </button>
                        <button className="text-red-500 font-semibold text-sm hover:underline">
                          Add New
                        </button>
                      </div>
                    </div>
                    <div className="text-gray-700 font-['Plus_Jakarta_Sans'] text-sm">
                      <p className="font-semibold text-gray-900">
                        Benjamin Harrison Whitmore
                      </p>
                      <p>+1(555) 246-8097</p>
                      <p>benjamin.whitmore@example.com</p>
                      <p>
                        4567 Oakwood Heights Avenue, Building 12, Apartment 34B,
                        Riverview District, New York, NY 10001, USA
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shipping Method */}
                <div className="border border-gray-300 rounded-lg p-4 bg-white">
                  <h3 className="font-semibold text-gray-900 mb-4 font-['Plus_Jakarta_Sans']">
                    Shipping Method
                  </h3>
                  <form className="space-y-3">
                    <label className="flex items-center border border-gray-300 rounded-lg p-3 cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="free"
                        className="mr-3"
                        checked={true}
                        readOnly
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Free</p>
                        <p className="text-gray-500 text-sm">
                          7-14 business days
                        </p>
                      </div>
                      <span className="ml-auto font-semibold">$0</span>
                    </label>
                    <label className="flex items-center border border-green-500 rounded-lg p-3 cursor-pointer bg-green-50">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="regular"
                        className="mr-3"
                        checked={false}
                        readOnly
                      />
                      <div>
                        <p className="font-semibold text-green-700">
                          Regular shipping
                        </p>
                        <p className="text-green-600 text-sm">
                          4-7 business days
                        </p>
                      </div>
                      <span className="ml-auto font-semibold text-green-700">
                        $2
                      </span>
                    </label>
                    <label className="flex items-center border border-gray-300 rounded-lg p-3 cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        className="mr-3"
                        checked={false}
                        readOnly
                      />
                      <div>
                        <p className="font-semibold text-gray-900">
                          Express shipping
                        </p>
                        <p className="text-gray-500 text-sm">
                          1-3 business days
                        </p>
                      </div>
                      <span className="ml-auto font-semibold">$5</span>
                    </label>
                  </form>
                </div>

                {/* Cart Items List */}
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg bg-white shadow-sm"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-20 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 font-['Plus_Jakarta_Sans'] truncate">
                          {item.name}
                        </h3>
                        <p className="text-green-600 font-bold font-['Plus_Jakarta_Sans']">
                          {item.price}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded font-['Plus_Jakarta_Sans']"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            handleQuantityChange(item.id, e.target.value)
                          }
                          className="w-16 text-center border border-gray-300 rounded px-2 py-1 font-['Plus_Jakarta_Sans']"
                        />
                        <button
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded font-['Plus_Jakarta_Sans']"
                        >
                          +
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900 font-['Plus_Jakarta_Sans']">
                          $
                          {(
                            parseFloat(item.price.replace("$", "")) *
                            item.quantity
                          ).toFixed(2)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="w-8 h-8 flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 rounded font-['Plus_Jakarta_Sans']"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Section: Promo Code and Order Summary */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* Promo Code Section */}
                <div className="border border-blue-300 rounded-lg p-4 bg-blue-50 text-blue-700 font-semibold cursor-pointer flex items-center justify-between">
                  <div>
                    <p>Apply Promo, Coupon, or Voucher</p>
                    <p className="text-sm font-normal">
                      Get Discount with your order
                    </p>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-['Plus_Jakarta_Sans']">
                    Order Summary
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600 font-['Plus_Jakarta_Sans']">
                      <span>
                        Subtotal (
                        {cart.reduce((total, item) => total + item.quantity, 0)}{" "}
                        items)
                      </span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 font-['Plus_Jakarta_Sans']">
                      <span>Tax (10%)</span>
                      <span>${(totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 font-['Plus_Jakarta_Sans']">
                      <span>Shipping Charge</span>
                      <span>$2.00</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-300 pt-4 mb-6">
                    <div className="flex justify-between text-xl font-bold text-gray-900 font-['Plus_Jakarta_Sans']">
                      <span>Total</span>
                      <span>${(totalPrice * 1.1 + 2).toFixed(2)}</span>
                    </div>
                  </div>

                  <button className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-['Plus_Jakarta_Sans'] font-medium">
                    Proceed to Checkout
                  </button>

                  <Link
                    to="/"
                    className="block text-center mt-4 text-green-600 hover:text-green-700 font-['Plus_Jakarta_Sans']"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
