import React from "react";

const LandingPage = () => {
  const handleGetStarted = () => {
    window.location.href = "/login";
  };

  return (
    <div className="bg-background text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed font-body">
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Be+Vietnam+Pro:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      <style>
        {`
          body { font-family: 'Be Vietnam Pro', sans-serif; background: linear-gradient(135deg, #f0f7ff 0%, #e8f1ff 50%, #f8fafc 100%); color: #0F172A; }
          .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
          .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        `}
      </style>

      <nav className="fixed top-0 w-full z-50 bg-white backdrop-blur-xl dark:bg-slate-900/80 shadow-md dark:shadow-none border-b border-gray-200">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent font-headline">
            Talk-Space
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              className="text-blue-700 dark:text-blue-400 font-semibold border-b-2 border-blue-700 font-headline tracking-tight"
              href="/login"
            >
              Features
            </a>
            <a
              className="text-gray-600 dark:text-blue-300 font-medium hover:text-blue-700 dark:hover:text-blue-200 transition-colors font-headline tracking-tight"
              href="/login"
            >
              Pricing
            </a>
            <a
              className="text-gray-600 dark:text-blue-300 font-medium hover:text-blue-700 dark:hover:text-blue-200 transition-colors font-headline tracking-tight"
              href="/login"
            >
              Community
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="text-gray-600 dark:text-blue-300 font-medium font-headline tracking-tight hover:text-blue-700 transition-colors"
              onClick={handleGetStarted}
            >
              Login
            </button>
            <button
              type="button"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md"
              onClick={handleGetStarted}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32">
        <section className="max-w-7xl mx-auto px-8 mb-24">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-sm font-semibold border border-blue-300">
                <span
                  className="material-symbols-outlined text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  electric_bolt
                </span>
                <span>Now with real-time typing signals</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold font-headline leading-[1.1] tracking-tighter text-blue-900">
                A warm, fast place for{" "}
                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">human connection</span>.
              </h1>
              <p className="text-xl text-blue-700 leading-relaxed max-w-xl">
                Experience conversation as it should be. Talk-Space combines
                the speed of light with the warmth of a handwritten letter.
                Designed for those who value depth.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-xl transform hover:scale-105"
                  onClick={handleGetStarted}
                >
                  Start Chatting
                </button>
                <button
                  type="button"
                  className="px-10 py-5 rounded-full text-lg font-bold text-blue-700 hover:bg-blue-100 border-2 border-blue-300 transition-all"
                  onClick={handleGetStarted}
                >
                  View Demo
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  <img
                    className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-md"
                    alt="Portrait of a smiling young creative professional woman with warm natural lighting and a soft bokeh background"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQn2ILwktD0foZJ-sHpwMR-iBfri40Vj-kzqT1K7Wcerc-thuUJLLlNSPRkvgU_pjFikJR5-mrcWMpsFOmWz7cLAtQhGbtthVXcahj9gWs9vwA4UJ_-0F_ORX9hSD_jl-vvTkTxtr-Di8_DMS_maPU1-ulIK1pCWL2yHkYh8--z5E-tqYTWPMjxh0fYXfBYc1cHMROm0h1XpyiLYJp_GJEHvpIpWsRq2EhmJjbVzsyelH76IYIUXTPYt1QlNbuG6oOaeqCKrsbwg"
                  />
                  <img
                    className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-md"
                    alt="Close-up of a friendly man with glasses in a modern minimalist workspace with soft warm ambient light"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTwDoWuQoV1mwuq7WyyKU-wKnZZnHL6sy0nhaJu2wjiAax07vt3wopJM2I_1ZI-3YoFIrY9DtkTer17yIUkV3ZB08Y6V9g2o1fRaifCP8A1vtyre0pR0izgtYz5do4aWpgTKBgmbR4TiMYuy3QqyeQUx_eMRZQgFeLHTZhVweTboOsqB3mBil-UA06ur8jZQx43dqCwB-HF8SoaYBEK_7yw4cqpF3ix7bgdb9q53fH9co478W3cfuEIsSqG3etcLi2c0dMa-QuFg"
                  />
                  <img
                    className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-md"
                    alt="Portrait of a person with expressive features smiling in a bright sunlit outdoor park setting"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUvzsmT8MTiiuqiIwjCw6oV5zd6IGAN2LvcM5QePG6iqflSLFtBVrcCdjAZgoT8wARJiXQu_3fXPizK8g3D09v5v-fdLHi0HFlip3FbmVC8GlfbohkyiZRUoONUTFkXlZfSmLtYd2fNoTWHAvqPUweaVafoaSM_Ci07UKP5evGxkMnppERNhiEO_vqwQ-n9JoDE_5ds6pBCssFcpSKL7ooc49a7Anhw2RITP680_DXQZK8SbTQflNCNrWV846cwgV9Cb3y8b_Ygg"
                  />
                </div>
                <p className="text-sm font-medium text-blue-700">
                  <span className="text-blue-900 font-bold">12k+</span> people
                  joined today
                </p>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-blue-200/40 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"></div>
              <div className="relative bg-white rounded-lg p-6 shadow-2xl overflow-hidden border border-blue-200">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                        alt="Alex Rivera smiling with a clean background and professional aesthetic"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwMvo0HrrjNtYXTqsFDB-a91KSsw2ce8AggoaROAz_xC4dbgOk_Fw3diEZ3zKMnvtCWjeNwaaMK_Vtsp1MZo4xN2EHPur-oKYji9l0Ye-bRlb1637BX3T_tdULmDcRSbWWwxbzNHjd0eYHBwD_tTejMcfG2HWWePo_AoNlYXC1d8koo9qZYE3qgJYfiovmsURY2PU3anrD6lAFEvBBAraOp4W7p-qvMLZIuLPoefgdYScIayK3WisBkmuCGqQOU8ENFBpD0HCi0A"
                    />
                    <div>
                      <h3 className="font-bold font-headline text-on-surface">
                        Alex Rivera
                      </h3>
                      <p className="text-xs text-tertiary font-medium">
                        Online Now
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    more_horiz
                  </span>
                </div>
                <div className="space-y-6">
                  <div className="flex flex-col items-start gap-1">
                    <div className="bg-surface-container-highest text-on-surface px-6 py-4 rounded-md rounded-tl-none max-w-[80%]">
                      Hey! Did you see the new editorial layout for the project?
                    </div>
                    <span className="text-[10px] font-medium text-on-surface-variant ml-2">
                      10:42 AM
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-4 rounded-DEFAULT rounded-tr-none max-w-[80%] shadow-lg shadow-primary/20">
                      Just checking it out now. It feels so much more human. The
                      spacing is perfect.
                    </div>
                    <span className="text-[10px] font-medium text-on-surface-variant mr-2">
                      10:43 AM
                    </span>
                  </div>
                  <div className="flex items-center gap-3 animate-pulse">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full"></div>
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full opacity-50"></div>
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full opacity-20"></div>
                    </div>
                    <span className="text-xs italic text-on-surface-variant">
                      Alex is typing...
                    </span>
                  </div>
                </div>
                <div className="mt-8 bg-surface-container-lowest rounded-full p-2 flex items-center shadow-sm">
                  <div className="p-2 text-on-surface-variant">
                    <span className="material-symbols-outlined">
                      sentiment_satisfied
                    </span>
                  </div>
                  <input
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-on-surface-variant"
                    placeholder="Type a warm reply..."
                    type="text"
                  />
                  <div className="bg-primary-container p-2 rounded-full text-white cursor-pointer">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      send
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-low py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl font-extrabold font-headline tracking-tight mb-4">
                Features for the digital age
              </h2>
              <p className="text-on-surface-variant">
                We've stripped away the noise to leave you with a communication
                tool that prioritizes clarity and emotional intelligence.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-surface rounded-lg p-10 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-primary-fixed rounded-xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    chat_bubble
                  </span>
                </div>
                <h3 className="text-xl font-bold font-headline mb-4">
                  Live Messaging
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  No lag, no delays. Experience instant transmission of
                  thoughts with our optimized sync engine.
                </p>
              </div>
              <div className="bg-surface rounded-lg p-10 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-tertiary-fixed rounded-xl flex items-center justify-center text-tertiary mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    group
                  </span>
                </div>
                <h3 className="text-xl font-bold font-headline mb-4">
                  Fluid Groups
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Gather your community in spaces that adapt to your
                  conversation flow, not the other way around.
                </p>
              </div>
              <div className="bg-surface rounded-lg p-10 hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-secondary-fixed rounded-xl flex items-center justify-center text-secondary mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    gesture
                  </span>
                </div>
                <h3 className="text-xl font-bold font-headline mb-4">
                  Typing Indicators
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  See the rhythm of the conversation. Our indicators feel
                  natural, mimicking the cadence of human breath.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square bg-primary-container rounded-lg flex flex-col items-center justify-center p-8 text-center text-white">
                  <span className="text-4xl font-bold font-headline mb-2">
                    99.9%
                  </span>
                  <span className="text-xs uppercase tracking-widest opacity-80">
                    Uptime
                  </span>
                </div>
                <img
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                  alt="Abstract visualization of flowing interconnected lines representing fast data transmission in warm blue and gold tones"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNHmCGFQifxoZ5atJTVy7x-Zx9lMtNC8Y6uK76f1vKDpZcxQnH5ed-zSvL0YQuj3fxWmH83T9n1VV6P9wtqITb-ui9mh4dOBLWdZVxywiAS3LOSjR0KPehoTNkOMAXKsV38kl_YLy-cNrcBIQB8By0MoGL6iiK_GTjiWFa7gwoM321wk9iAhvQ5OU4vOk_amI8AUTLO7xe7F13G_Mor776aUatEq90_hegZ-QbHCEkuOB63ecC0ISRfmoK9JhPUPxqg_SIhje73A"
                />
              </div>
              <div className="space-y-4 pt-12">
                <img
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                  alt="Candid photograph of two people laughing during a video call, reflecting genuine human connection through technology"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbSoJwVGAcaWfkLZ8-Ww9KOyKBO7_ykoSVBtP0qxx7QJyJH71-dpF8o8m663-wf2iUWzYrTzqPPNLFnvLtctV1I1pM6vxYHA-Gd11AyGVaIPfoYl7kHWddAdqOXabeVbsaBbkAIsanVvI21TED1eBU1D6MgJRm9v8mypFntUoXanXjp62U2bx-xHaAOE0I-ZhHVjGCqBmbxLUwmXp5lOde1VsgEFMlwQUMoom2WsNXfJp7Z-eT33PAhP7uigwYbUZJt8GyN8tSAg"
                />
                <div className="aspect-square bg-surface-container-highest rounded-lg flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-4xl font-bold font-headline text-on-surface mb-2">
                    4.9/5
                  </span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">
                    User Rating
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-5xl font-extrabold font-headline tracking-tight leading-tight">
                Built for the{" "}
                <span className="text-tertiary">human heart</span>, engineered
                for scale.
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Talk-Space wasn't just built to send text. It was built to
                bridge distances. Our architecture ensures that whether you're
                chatting with a friend next door or a team across the ocean,
                the feeling remains intimate and immediate.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span className="font-medium">
                    End-to-end encryption by default
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span className="font-medium">
                    Cross-platform sync across all devices
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span className="font-medium">
                    No-bloat, distraction-free interface
                  </span>
                </li>
              </ul>
              <div className="pt-4">
                <button
                  type="button"
                  className="bg-on-surface text-surface px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all flex items-center gap-3"
                  onClick={handleGetStarted}
                >
                  Our Mission{" "}
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 mb-24">
          <div className="bg-gradient-to-r from-primary to-primary-container rounded-lg p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full"></div>
              <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-6 relative z-10">
              Ready to feel the difference?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10 relative z-10">
              Join thousands of people who have found their sanctuary for
              conversation. Fast, warm, and free to start.
            </p>
            <div className="flex justify-center relative z-10">
              <button
                type="button"
                className="bg-white text-primary px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-all shadow-2xl"
                onClick={handleGetStarted}
              >
                Create Your Space
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-orange-50 dark:bg-stone-950 w-full py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-orange-100/50 dark:border-stone-800 max-w-7xl mx-auto pt-12">
          <div className="mb-8 md:mb-0">
            <div className="font-black text-stone-900 dark:text-stone-100 text-2xl font-headline tracking-tighter mb-4">
              Talk-Space
            </div>
            <p className="text-stone-400 font-medium font-body max-w-xs">
              Connecting minds through the beauty of modern conversation
              architecture.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex flex-col gap-3">
              <span className="font-plus-jakarta text-xs uppercase tracking-widest text-primary mb-2">
                Product
              </span>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Features
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Security
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Mobile App
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-plus-jakarta text-xs uppercase tracking-widest text-primary mb-2">
                Legal
              </span>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Privacy Policy
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Terms of Service
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Cookie Policy
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-plus-jakarta text-xs uppercase tracking-widest text-primary mb-2">
                Support
              </span>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Help Center
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                Contact Us
              </a>
              <a
                className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-medium"
                href="/login"
              >
                API Status
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-orange-100/20 text-center">
          <p className="font-plus-jakarta text-xs uppercase tracking-widest text-stone-400">
            © 2024 Talk-Space. Designed for human connection.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
