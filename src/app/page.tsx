export default function HomePage() {

  const siteMenu = [
    { name: "Home", href: "#home" },
    { name: "Why Choose", href: "#why" },
    { name: "Bonus", href: "#bonus" },
    { name: "Collections", href: "#collect" },
    { name: "Contact", href: "#contact" },

  ];


  const features = [
    {
      title: "Instant Withdrawals",
      subtitle: "FAST PAYOUTS",
      desc: "Experience lightning-fast transactions with secure payment systems.",
      icon: "⚡",
    },
    {
      title: "24/7 Live Support",
      subtitle: "ALWAYS ONLINE",
      desc: "Professional support agents ready to assist you anytime.",
      icon: "🎧",
    },
    {
      title: "Advanced Analytics",
      subtitle: "SMART INSIGHTS",
      desc: "Track sports trends and gaming statistics in real-time.",
      icon: "📊",
    },
    {
      title: "Secure Platform",
      subtitle: "100% PROTECTED",
      desc: "Enterprise-grade encryption and secure account protection.",
      icon: "🛡️",
    },
  ];

    const gamesCategory = ["All", "Casino", "Sports", "Slots"];  

const games = [
  {
    title: "Live Casino",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900",
  },
  {
    title: "Cricket Betting",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=900",
  },
  {
    title: "Roulette",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?w=900",
  },
  {
    title: "Blackjack",
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=900",
  },
  {
    title: "Teen Patti",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=900",
  },
  {
    title: "Slots",
    image:
      "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=900",
  },
  {
    title: "Sportsbook",
    image:
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=900",
  },
  {
    title: "Jackpots",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=900",
  },
];

  const faqs = [
    {
      q: "How do I create an account?",
      a: "Click the Sign Up button, complete your registration, and verify your details to start instantly.",
    },
    {
      q: "Is 24KWINNER mobile friendly?",
      a: "Yes, the platform is fully optimized for mobile, tablet, and desktop experiences.",
    },
    {
      q: "How quickly are withdrawals processed?",
      a: "Most withdrawals are processed instantly depending on your payment method.",
    },
    {
      q: "What bonuses are available?",
      a: "New users can enjoy up to 100% welcome bonuses and ongoing promotional rewards.",
    },
  ];


const roadMap = [
  {
    tag: "Feature 1",
    title: "REAL PLAYERS, REAL FUN",
    icon: "🎮",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900",
    points: [
      "Join competitive real-player rooms",
      "Voice chat enabled",
      "Win real coin rewards",
    ],
  },
  {
    tag: "Feature 2",
    title: "CHALLENGE YOUR GAME",
    icon: "💬",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900",
    points: [
      "Private strategy app",
      "Bragging rights guaranteed",
      "Fast skill-based matches",
    ],
  },
  {
    tag: "Feature 3",
    title: "SEAMLESS GAMEPLAY",
    icon: "📱",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900",
    points: [
      "Optimized for all networks",
      "PNG-certified fair play",
      "Stunning modern ludo visuals",
    ],
  },
  {
    tag: "Feature 4",
    title: "PLAY ACROSS INDIA",
    icon: "🏆",
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=900",
    points: [
      "Local rules support",
      "Pan-India leaderboards",
      "Compete with regional masters",
    ],
  },
];


const badges = [
      {
        title: "Join the Fun",
        desc: "Play exciting real-time multiplayer games with smooth gameplay and premium rewards.",
        button: "Join Now",
          url:"https://indno1.com?popup=login",
      },
      {
        title: "Pros and Cons",
        desc: "Compete with skilled players, unlock achievements, and enjoy advanced gaming features.",
        button: "Explore",
        url:"https://indno1.com/?popup=promotions",
      },
      {
        title: "App Download",
        desc: "Download the mobile app for seamless gaming experience across all devices.",
        button: "Download",
          url:"https://indno1.com/?popup=download",
      },
    ];



  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-2xl font-black tracking-tight text-amber-400">
            24KWINNER
          </div>

          <nav className="hidden gap-8 text-sm text-gray-300 md:flex">
            {siteMenu.map(
              (item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="transition-all duration-300 hover:text-emerald-400"
                >
                  {item.name}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/10 px-5 py-2 text-sm text-gray-300 transition-all duration-300 hover:border-emerald-500/30 hover:text-white">
              Login
            </button>

            <button className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-amber-300">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="bg-[#040d08] py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          {/* LEFT */}
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              PREMIUM GAMING EXPERIENCE
            </p>

            <h1 className="text-5xl font-black leading-none tracking-tight text-white md:text-7xl">
              SPORTS &
              <span className="block text-emerald-500">
                CASINO PLATFORM
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Enter the next generation gaming and sports analytics ecosystem
              with luxury-level performance, advanced live betting systems,
              premium rewards, and elite casino experiences.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
               <a
            href="https://indno1.com?popup=login"             
            title="24KWINNER Start Winning"
             rel="noopener noreferrer"  
          >
              <button className="rounded-full bg-amber-400 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-amber-300">
                Start Winning
              </button></a>


<a
            href="https://indno1.com/?popup=download"             
            title="24KWINNER App Download"
             rel="noopener noreferrer"  
          >
              <button className="rounded-full border border-emerald-500/30 bg-transparent px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/10">
                Download App
              </button></a>
            </div>
          </div>

         {/* RIGHT */}
<div className="relative">
  
  {/* OUTER GLOW */}
  <div className="absolute inset-0 rounded-[40px] bg-emerald-500/10 blur-3xl"></div>

  {/* MAIN CARD */}
  <div className="relative overflow-hidden rounded-[40px] border border-emerald-400/20 bg-transparent p-4">
    
    {/* TOP LIGHT REFLECTION */}
    <div className="pointer-events-none absolute left-0 top-0 h-40 w-full bg-white/5 blur-3xl"></div>

    {/* INNER BORDER */}
    <div className="pointer-events-none absolute inset-[1px] rounded-[38px] border border-white/10"></div>

    {/* IMAGE */}
    <div className="relative overflow-hidden rounded-[30px]">
      <img
        src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900"
        alt="Gaming Hero"
        className="h-[520px] w-full object-cover"
      />

      {/* BOTTOM OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

      {/* CONTENT */}
      <div id="contact" className="absolute bottom-10 left-10 right-10">
        <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-amber-400/20 bg-black/30 px-5 py-3 backdrop-blur-md">
          <span className="text-2xl">🎰</span>

          <span className="text-sm font-semibold tracking-[0.2em] text-amber-400">
            PREMIUM EXPERIENCE
          </span>
        </div>

        <h3 className="text-4xl font-black tracking-tight text-white">
          GOLDEN CASINO
        </h3>

        <p className="mt-4 max-w-md text-sm leading-7 text-gray-300">
          Ultra-modern gaming experience with premium visuals and seamless
          multiplayer gameplay.
        </p>
      </div>
    </div>
  </div>
</div>

          
        </div>
      </section>

    {/* BADGES */}
<section className="border-y border-white/5 bg-black py-20">
  <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
    
    {badges.map((item, index) => (
      <div
        key={item.title}
        className={`
          group relative overflow-hidden border border-emerald-400/20 
          bg-white/5 backdrop-blur-2xl
          p-8 shadow-[0_8px_40px_rgba(0,0,0,0.45)]
          transition-all duration-500
          hover:border-amber-400/40
          hover:bg-white/[0.08]
          hover:shadow-[0_0_50px_rgba(16,185,129,0.18)]

          ${
            index === 1
              ? "rounded-[26px]"
              : "rounded-tl-[34px] rounded-br-[34px] rounded-tr-[10px] rounded-bl-[10px]"
          }
        `}
      >
        {/* GLASS OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.10] via-transparent to-emerald-400/[0.04]"></div>

        {/* LIGHT REFLECTION */}
        <div className="absolute -top-20 left-[-30%] h-40 w-[160%] rotate-6 bg-white/10 blur-3xl"></div>

        {/* INNER STROKE */}
        <div className="absolute inset-[1px] rounded-[inherit] border border-white/10"></div>

        {/* CENTER CARD GLOW */}
        {index === 1 && (
          <div className="absolute inset-0 bg-emerald-400/10 blur-3xl"></div>
        )}

        {/* CONTENT */}
        <div className="relative z-10">
          
          {/* ICON */}
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-2xl text-emerald-400 backdrop-blur-xl">
            {index === 0 ? "🎮" : index === 1 ? "⚡" : "📱"}
          </div>

          {/* TITLE */}
          <h3 className="text-3xl font-black tracking-tight text-amber-400">
            {item.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="mt-5 text-sm leading-7 text-gray-300">
            {item.desc}
          </p>

          {/* BUTTON */}
          <a
          href={item.url}
          title={item.title}
          rel="noopener noreferrer"
          >
          <button className="mt-8 rounded-full border border-amber-400/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-amber-400 hover:text-black">
            {item.button}
          </button>
          </a>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* WHY CHOOSE */}
      <section id="Why" className="bg-[#040d08] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              PLATFORM BENEFITS
            </p>

            <h2 className="text-4xl font-black tracking-tight md:text-6xl">
              Why Choose 24KWINNER?
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {features.map((item) => (
              <div
                key={item.title}
                className="rounded-[30px] border border-white/5 bg-stone-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/30"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-3xl text-emerald-400">
                  {item.icon}
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
                  {item.subtitle}
                </p>

                <h3 className="mb-4 text-2xl font-black tracking-tight">
                  {item.title}
                </h3>

                <p className="leading-7 text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}    
<section id="bonus" className="bg-black py-20">
  <div className="mx-auto max-w-7xl px-6">
    <div className="mb-16 text-center">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
        GAME FEATURES
      </p>

      <h2 className="text-4xl font-black tracking-tight md:text-6xl">
        Register & Get 100% Bonus
      </h2>
    </div>

    <div className="grid gap-16">
      {roadMap.map((feature, i) => (
        <div
          key={feature.title}
          className="grid items-center gap-10 md:grid-cols-2"
        >
          {/* IMAGE */}
          <div className={i % 2 === 0 ? "md:order-1" : "md:order-2"}>
            <div className="overflow-hidden rounded-[32px] border border-emerald-500/20 bg-[#040d08] p-3 shadow-2xl transition-all duration-300 hover:border-amber-400/40">
              <img
                src={feature.image}
                alt={feature.title}
                className="h-[320px] w-full rounded-[24px] object-cover transition-all duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-amber-400">
              {feature.tag}
            </p>

            <h2 className="max-w-md text-3xl font-black leading-tight tracking-tight md:text-5xl">
              {feature.title}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Experience modern real-time multiplayer gameplay with seamless
              matchmaking, optimized servers, and social interactions designed
              for Indian players.
            </p>

           
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* GAMES */}
      <section id="collect" className="bg-[#040d08] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                GAMING COLLECTION
              </p>

              <h2 className="text-4xl font-black tracking-tight md:text-6xl">
                Explore Our Top Games
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {gamesCategory.map((tab, index) => (
                <button
                  key={tab}
                  className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    index === 0
                      ? "bg-amber-400 text-black"
                      : "border border-white/10 bg-stone-950 text-gray-300 hover:border-emerald-500/30"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
  {games.map((game) => (
    <div
      key={game.title}
      className="group overflow-hidden rounded-[28px] border border-white/5 bg-stone-950 p-3 transition-all duration-300 hover:border-emerald-500/30"
    >
      <div className="relative h-64 overflow-hidden rounded-[22px]">
        
        {/* IMAGE */}
        <img
          src={game.image}
          alt={game.title}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

        {/* EMERALD GLOW */}
        <div className="absolute inset-0 bg-emerald-500/10 opacity-0 transition-all duration-500 group-hover:opacity-100"></div>

        {/* CONTENT */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="mb-3 inline-flex rounded-full border border-amber-400/20 bg-black/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400 backdrop-blur-md">
            Premium Game
          </div>

          <h3 className="text-2xl font-black tracking-tight text-white">
            {game.title}
          </h3>
        </div>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* PROMO + FAQ */}
      <section id="why" className="bg-black py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* PROMOS */}
          <div className="mb-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              "VIP Rewards",
              "Crypto Support",
              "Live Tournaments",
              "Daily Cashback",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[30px] border border-amber-400/20 bg-gradient-to-br from-stone-950 to-black p-8"
              >
                <div className="mb-5 inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Premium
                </div>

                <h3 className="text-3xl font-black tracking-tight">
                  {item}
                </h3>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mx-auto max-w-4xl">
            <div className="mb-14 text-center">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
                FREQUENTLY ASKED
              </p>

              <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                Questions & Answers
              </h2>
            </div>

            <div className="space-y-5">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-[24px] border border-white/10 bg-[#040d08] p-7 transition-all duration-300 open:border-emerald-500/30"
                >
                  <summary className="cursor-pointer list-none text-lg font-bold tracking-tight">
                    <div className="flex items-center justify-between gap-5">
                      {faq.q}

                      <span className="text-emerald-400 transition-all duration-300 group-open:rotate-45">
                        +
                      </span>
                    </div>
                  </summary>

                  <p className="mt-5 leading-7 text-gray-400">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#040d08] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-4">
          <div>
            <h3 className="text-3xl font-black tracking-tight text-amber-400">
              24KWINNER
            </h3>

            <p className="mt-5 leading-7 text-gray-400">
              Ultra-premium sports and casino analytics experience designed for
              modern players worldwide.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              About Us
            </h4>

            <div className="space-y-4 text-gray-400">
              <a href="#" className="block hover:text-white">
                Company
              </a>
              <a href="#" className="block hover:text-white">
                Careers
              </a>
              <a href="#" className="block hover:text-white">
                Partners
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              Help
            </h4>

            <div className="space-y-4 text-gray-400">
              <a href="#" className="block hover:text-white">
                Support
              </a>
              <a href="#" className="block hover:text-white">
                Terms
              </a>
              <a href="#" className="block hover:text-white">
                Privacy
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              Games
            </h4>

            <div className="space-y-4 text-gray-400">
              <a href="#" className="block hover:text-white">
                Casino
              </a>
              <a href="#" className="block hover:text-white">
                Sports
              </a>
              <a href="#" className="block hover:text-white">
                Slots
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-8 border-t border-white/5 px-6 pt-10 md:flex-row">
          <p className="text-center text-sm text-gray-500">
            © 2026 24KWINNER. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {["FB", "IG", "TW", "YT"].map((social) => (
              <a
                key={social}
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-sm text-gray-400 transition-all duration-300 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}