import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const CartDropdown = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleContinueShopping = () => {
    setIsOpen(false);
    navigate("/");
  };

  const totalPrice = getTotalPrice();

  if (!isOpen) return null;

  if (cart.length === 0) {
    return (
      <div className="fixed top-4 right-0 w-96 p-6 bg-white border border-gray-300 rounded shadow-lg z-50 h-[calc(100vh-1rem)] flex flex-col justify-between overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Shopping Cart</h3>
          <button
            onClick={handleClose}
            className="w-6 h-6 flex items-center justify-center rounded-full bg-green-100 text-green-600 hover:bg-green-200"
            aria-label="Close cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <p className="text-gray-600 self-center flex-grow flex items-center justify-center">
          Your cart is empty
        </p>
        <button
          onClick={handleContinueShopping}
          className="w-full py-3 mt-3 bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors rounded-full"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="fixed top-16 right-0 w-96 p-6 bg-white border border-gray-300 rounded shadow-lg z-50 h-[calc(100vh-1rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Shopping Cart</h3>
        <button
          onClick={handleClose}
          className="w-6 h-6 flex items-center justify-center rounded-full bg-green-100 text-green-600 hover:bg-green-200"
          aria-label="Close cart"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 border border-gray-200 rounded"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold truncate">{item.name}</h4>
              <p className="text-gray-600 text-sm">
                {item.color ? `${item.color} | ` : ""}
                {item.size ? item.size : ""}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-400 line-through text-sm">
                  {item.originalPrice}
                </span>
                <span className="text-green-600 font-bold text-base">
                  {item.discountedPrice}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-600 text-white text-sm font-semibold"
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20 12H4"
                    />
                  </svg>
                </button>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-black text-white text-sm font-semibold">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-sm font-semibold"
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <button
              onClick={() => handleRemoveItem(item.id)}
              className="flex items-center gap-1 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold hover:bg-orange-200"
              aria-label={`Remove ${item.name} from cart`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-300 pt-6 mt-6">
        <div className="flex justify-between font-bold text-gray-900 mb-6">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button
          onClick={() => {
            // Use react-router navigate for SPA navigation
            navigate("/checkout");
          }}
          className="w-full py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors font-semibold"
        >
          Proceed to Checkout
        </button>
        <button
          onClick={handleClose}
          className="w-full py-3 mt-3 bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors rounded-full"
        >
          Continue Shopping
        </button>
        <p className="text-xs text-gray-400 mt-2">
          Shipping Tax & Discount Calculate at Checkout
        </p>
      </div>
    </div>
  );
};

export default CartDropdown;
