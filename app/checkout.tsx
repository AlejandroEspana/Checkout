import Image from "next/image";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] flex flex-col">
      {/* Header */}
      <header className="bg-[#0a1977] w-full flex flex-col items-center pt-6 pb-12 relative">
        <div className="w-full max-w-[900px] flex items-center justify-between px-8">
          <button className="text-white text-sm font-medium flex items-center gap-2 opacity-80 hover:opacity-100 transition">
            <span className="inline-block rotate-180">←</span> Go Back
          </button>
          <div className="text-white text-3xl font-bold tracking-[0.2em]">201Y</div>
          <button className="text-white text-2xl opacity-80 hover:opacity-100 transition">
            <span className="sr-only">Menu</span>
            <svg width="28" height="28" fill="none" viewBox="0 0 28 28"><rect y="6" width="28" height="2" rx="1" fill="white"/><rect y="13" width="28" height="2" rx="1" fill="white"/><rect y="20" width="28" height="2" rx="1" fill="white"/></svg>
          </button>
        </div>
        {/* Stepper */}
        <nav className="w-full max-w-[900px] mt-8 flex items-center justify-between px-8">
          <ol className="flex items-center w-full justify-between">
            <li className="flex-1 flex items-center">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-[#ffb43a] flex items-center justify-center text-white font-bold">1</div>
                <span className="ml-3 text-white font-medium">Personal details</span>
              </div>
            </li>
            <li className="flex-1 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white text-[#0a1977] font-bold flex items-center justify-center">2</div>
              <span className="ml-3 text-white font-medium">Order details</span>
            </li>
            <li className="flex-1 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-white text-[#0a1977] font-bold flex items-center justify-center">3</div>
              <span className="ml-3 text-white font-medium">Payment</span>
            </li>
            <li className="flex-1 flex items-center justify-end">
              <div className="w-8 h-8 rounded-full bg-white text-[#0a1977] font-bold flex items-center justify-center">4</div>
              <span className="ml-3 text-white font-medium">Confirmation</span>
            </li>
          </ol>
          <button className="ml-8 text-white text-sm opacity-80 hover:opacity-100 transition">Previous step</button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col items-center px-4">
        <div className="w-full max-w-[1100px] flex flex-col lg:flex-row gap-8 mt-[-60px]">
          {/* Order Items Card */}
          <section className="flex-1 bg-white rounded-xl shadow-[0_8px_32px_0_rgba(10,25,119,0.08)] p-8 min-w-[350px] max-w-[600px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-[#0a1977]">Order items</h2>
              <button className="text-[#0a1977] text-sm font-medium flex items-center gap-1 opacity-80 hover:opacity-100 transition">
                <svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path d="M2 8h12M8 2v12" stroke="#0a1977" strokeWidth="2" strokeLinecap="round"/></svg>
                Edit shopping cart
              </button>
            </div>
            {/* Items List */}
            <div className="flex flex-col gap-6">
              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-[#f6f7fb] flex items-center justify-center overflow-hidden">
                  <Image src="/case.png" alt="Silicone Case for iPhone 7" width={64} height={64} />
                </div>
                <div className="flex-1">
                  <div className="text-[#0a1977] font-semibold">Silicone Case for iPhone 7</div>
                  <div className="text-xs text-[#7a7a7a]">Product color: Midnight Blue, Turquoise Blue</div>
                  <div className="text-xs text-[#7a7a7a]">Quantity: 2 items</div>
                </div>
                <div className="text-right">
                  <div className="text-[#0a1977] font-bold text-lg">€ 36.40</div>
                  <div className="text-xs text-[#7a7a7a]">€ 18.20 per item</div>
                </div>
              </div>
              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-[#f6f7fb] flex items-center justify-center overflow-hidden">
                  <Image src="/glass.png" alt="Tempered glass for iPhone" width={64} height={64} />
                </div>
                <div className="flex-1">
                  <div className="text-[#0a1977] font-semibold">Tempered glass for Iphone</div>
                  <div className="text-xs text-[#7a7a7a]">Size: Iphone 7, Iphone 8</div>
                  <div className="text-xs text-[#7a7a7a]">Quantity: 4 items</div>
                </div>
                <div className="text-right">
                  <div className="text-[#0a1977] font-bold text-lg">€ 20.00</div>
                  <div className="text-xs text-[#7a7a7a]">€ 5.00 per item</div>
                </div>
              </div>
              {/* Item 3 (identical to 2) */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-[#f6f7fb] flex items-center justify-center overflow-hidden">
                  <Image src="/glass.png" alt="Tempered glass for iPhone" width={64} height={64} />
                </div>
                <div className="flex-1">
                  <div className="text-[#0a1977] font-semibold">Tempered glass for Iphone</div>
                  <div className="text-xs text-[#7a7a7a]">Size: Iphone 7, Iphone 8</div>
                  <div className="text-xs text-[#7a7a7a]">Quantity: 4 items</div>
                </div>
                <div className="text-right">
                  <div className="text-[#0a1977] font-bold text-lg">€ 20.00</div>
                  <div className="text-xs text-[#7a7a7a]">€ 5.00 per item</div>
                </div>
              </div>
            </div>
            {/* Discount code */}
            <div className="mt-8 text-center text-[#7a7a7a] text-sm cursor-pointer hover:underline">
              Have discount code? Click to enter it.
            </div>
          </section>

          {/* Summary Card */}
          <aside className="w-full max-w-[320px] flex flex-col gap-4">
            <div className="bg-white rounded-xl shadow-[0_8px_32px_0_rgba(10,25,119,0.08)] p-6">
              <h3 className="text-[#0a1977] font-bold text-base mb-4">Summary</h3>
              <div className="text-xs text-[#7a7a7a] mb-4">The total cost consist of the tax, insurance and the delivery charge.</div>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>€ 56.40</span></div>
                <div className="flex justify-between"><span>Delivery</span><span className="text-[#0a1977] font-bold">FREE</span></div>
                <div className="flex justify-between"><span>Tax</span><span>€ 11.84</span></div>
                <div className="flex justify-between"><span>Insurance</span><span>€ 7.00</span></div>
              </div>
              <div className="border-t border-[#e5e7eb] my-4"></div>
              <div className="flex justify-between text-base font-bold text-[#0a1977]">
                <span>TOTAL:</span>
                <span>€ 75.24</span>
              </div>
            </div>
            {/* Delivery */}
            <div className="bg-white rounded-xl shadow-[0_8px_32px_0_rgba(10,25,119,0.08)] p-4 flex items-center justify-between cursor-pointer">
              <span className="text-[#0a1977] font-medium">Delivery</span>
              <svg width="20" height="20" fill="none" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" stroke="#e5e7eb" strokeWidth="2"/><path d="M8 13l4-3-4-3" stroke="#0a1977" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <button className="w-full bg-[#0a1977] text-white font-bold py-3 rounded-lg mt-2 text-base transition hover:bg-[#1327b6]">Next step</button>
          </aside>
        </div>
      </main>
      {/* Footer */}
      <footer className="w-full flex flex-col items-center mt-16 mb-8">
        <div className="w-full max-w-[1100px] border-t border-dashed border-[#e5e7eb] mb-8"></div>
        <div className="w-full max-w-[1100px] flex flex-col md:flex-row items-center justify-between gap-8 px-4">
          {/* Info 1 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <div className="mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="#f6f7fb"/><path d="M16 22c-3.314 0-6-2.686-6-6 0-3.314 2.686-6 6-6s6 2.686 6 6c0 3.314-2.686 6-6 6zm0-10a4 4 0 100 8 4 4 0 000-8z" fill="#ffb43a"/></svg>
            </div>
            <div className="font-bold text-[#0a1977] mb-1">Your information is Safe</div>
            <div className="text-xs text-[#7a7a7a] max-w-[220px]">The total cost consist of the tax, insurance and the delivery charge.</div>
          </div>
          {/* Info 2 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <div className="mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="#f6f7fb"/><path d="M16 10a2 2 0 012 2v2h-4v-2a2 2 0 012-2zm-6 6v4a6 6 0 0012 0v-4h-2v4a4 4 0 11-8 0v-4h-2z" fill="#ffb43a"/></svg>
            </div>
            <div className="font-bold text-[#0a1977] mb-1">Secure checkout</div>
            <div className="text-xs text-[#7a7a7a] max-w-[220px]">The total cost consist of the tax, insurance and the delivery charge.</div>
          </div>
          {/* Info 3 */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <div className="mb-2">
              <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="#f6f7fb"/><path d="M22 16a6 6 0 11-12 0 6 6 0 0112 0zm-6 4a4 4 0 100-8 4 4 0 000 8zm0-10a2 2 0 100 4 2 2 0 000-4z" fill="#ffb43a"/></svg>
            </div>
            <div className="font-bold text-[#0a1977] mb-1">24/7 Support</div>
            <div className="text-xs text-[#7a7a7a] max-w-[220px]">The total cost consist of the tax, insurance and the delivery charge.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
