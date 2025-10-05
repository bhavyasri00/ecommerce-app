import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/common/Layout";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="min-h-screen bg-white p-6 max-w-7xl mx-auto">
        <h1 className="text-lg font-semibold mb-6">Order Details</h1>

        {/* Progress bar */}
        <div className="flex items-center justify-center gap-6 mb-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">
              ✓
            </div>
            <span className="mt-1 text-xs text-gray-600">Cart</span>
          </div>
          {/* Line */}
          <div className="flex-1 h-[2px] bg-green-600"></div>
          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">
              ✓
            </div>
            <span className="mt-1 text-xs text-gray-600">Checkout</span>
          </div>
          {/* Line */}
          <div className="flex-1 h-[2px] bg-green-600"></div>
          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border-2 border-green-600 flex items-center justify-center text-green-600 text-xs font-semibold">
              3
            </div>
            <span className="mt-1 text-xs font-semibold text-green-600">
              Success
            </span>
          </div>
        </div>

        {/* Confirmation message */}
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold mb-4">
            Thank you for your order!
          </h2>
          <p className="text-gray-700 mb-6">
            Your payment has been successfully processed.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-green-600 text-white rounded font-semibold hover:bg-green-700 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default OrderSuccess;
