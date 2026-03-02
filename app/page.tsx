
export default function CheckoutPage() {
  const items = [
    {
      id: 1,
      name: "Silicone Case for iPhone 7",
      color: "Product color: Midnight Blue, Turquoise Blue",
      quantity: 2,
      price: 36.4,
      pricePerUnit: 18.2,
    },
    {
      id: 2,
      name: "Tempered glass for Iphone",
      color: "Size: Iphone 7, Iphone 8",
      quantity: 4,
      price: 20.0,
      pricePerUnit: 5.0,
    },
    {
      id: 3,
      name: "Tempered glass for Iphone",
      color: "Size: Iphone 7, Iphone 8",
      quantity: 4,
      price: 20.0,
      pricePerUnit: 5.0,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* HEADER */}
      <header className="bg-[#001a4d] text-white">
        {/* Top Bar */}
        <div className="border-b border-[#002e7f]">
          <div className="max-w-screen-xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
            <button className="flex items-center gap-2 text-sm font-medium hover:text-gray-300 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Go Back
            </button>
            <div className="text-2xl font-bold tracking-tight">201X</div>
            <button className="p-2 hover:bg-[#002e7f] rounded transition-colors">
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-[#1e3a8a]">
          <div className="max-w-screen-xl mx-auto px-6 sm:px-8 py-4">
            <div className="flex items-center justify-between gap-8">
              {/* Steps Container */}
              <div className="flex items-center gap-8">
                {/* Step 1 - Complete */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-yellow-500 flex items-center justify-center text-white text-xs font-bold">
                    ✓
                  </div>
                  <span className="text-sm font-medium">Personal details</span>
                </div>

                {/* Step 2 - Active */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-white text-[#1e3a8a] flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <span className="text-sm font-medium">Order details</span>
                </div>

                {/* Step 3 - Pending */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-xs font-medium text-gray-300">
                    3
                  </div>
                  <span className="text-sm font-medium text-gray-300">Payment</span>
                </div>

                {/* Step 4 - Pending */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-xs font-medium text-gray-300">
                    4
                  </div>
                  <span className="text-sm font-medium text-gray-300">Confirmation</span>
                </div>
              </div>

              {/* Previous Step */}
              <button className="text-sm font-medium hover:text-gray-200 transition-colors">
                ← Previous step
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow">
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT PANEL - Order Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Card Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                  <h2 className="text-base font-semibold text-gray-900">Order items</h2>
                  <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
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
                        d="M11 5h6M11 9h6M11 13h6M11 17h6M5 5h.01M5 9h.01M5 13h.01M5 17h.01"
                      />
                    </svg>
                    <span>Edit shopping cart</span>
                  </button>
                </div>

                {/* Items */}
                <div className="px-6 py-6 space-y-6">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`flex gap-4 ${idx < items.length - 1 ? "pb-6 border-b border-gray-200" : ""}`}
                    >
                      {/* Product Image */}
                      <div className="h-16 w-16 bg-gray-200 rounded flex-shrink-0 overflow-hidden" />

                      {/* Product Info */}
                      <div className="flex-grow">
                        <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{item.color}</p>
                        <p className="text-xs text-gray-600">Quantity: {item.quantity} items</p>
                      </div>

                      {/* Price */}
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-semibold text-gray-900">€{item.price.toFixed(2)}</p>
                        <p className="text-xs text-gray-600 mt-1">€{item.pricePerUnit.toFixed(2)} per item</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    Have discount code? Click to enter it.
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL - Summary */}
            <div className="flex flex-col gap-5">
              {/* Summary Card */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-5">Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Subtotal</span>
                    <span className="font-medium text-gray-900">€56.40</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Delivery</span>
                    <span className="font-medium text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Tax</span>
                    <span className="font-medium text-gray-900">€11.84</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Insurance</span>
                    <span className="font-medium text-gray-900">€7.00</span>
                  </div>
                  <div className="flex justify-between pt-3 mt-3 border-t border-gray-300">
                    <span className="font-semibold text-gray-900">TOTAL:</span>
                    <span className="font-semibold text-gray-900">€75.24</span>
                  </div>
                </div>
              </div>

              {/* Delivery Button */}
              <button className="bg-white rounded-lg shadow-md px-6 py-4 flex items-center justify-between font-medium text-gray-900 hover:shadow-lg transition-shadow">
                <span>Delivery</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>

              {/* Next Step CTA */}
              <button className="w-full bg-[#001a4d] text-white font-semibold py-4 rounded-lg hover:bg-[#002e7f] transition-colors shadow-md text-base">
                Next step
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* ==== FOOTER ==== */}
      <footer className="bg-white border-t border-gray-200 mt-12 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {/* Security Info */}
            <div className="flex flex-col items-center text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-4"
              >
                <circle cx="12" cy="16" r="1" />
                <rect x="3" y="10" width="18" height="12" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              </svg>
              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                Your information is Safe
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                The total cost consist of the tax, insurance and the delivery charge.
              </p>
            </div>

            {/* Secure Checkout Info */}
            <div className="flex flex-col items-center text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-4"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                Secure checkout
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                The total cost consist of the tax, insurance and the delivery charge.
              </p>
            </div>

            {/* Support Info */}
            <div className="flex flex-col items-center text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-4"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <h4 className="font-semibold text-gray-900 text-sm mb-2">
                24/7 Support
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                The total cost consist of the tax, insurance and the delivery charge.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
