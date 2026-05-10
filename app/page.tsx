export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 backdrop-blur-xl bg-black/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold text-orange-500">
            Bitprice
          </div>

          <div className="hidden md:flex gap-8 text-sm text-zinc-300">
            <button className="hover:text-white transition">
              Markets
            </button>

            <button className="hover:text-white transition">
              Scanner
            </button>

            <button className="hover:text-white transition">
              AI Radar
            </button>

            <button className="hover:text-white transition">
              Analysis
            </button>
          </div>

          <button className="bg-orange-500 hover:bg-orange-400 text-black px-4 py-2 rounded-xl font-medium transition">
            Launch App
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-sm mb-6">
            AI-Powered Crypto Intelligence
          </div>

          <h1 className="text-6xl font-bold leading-tight">
            Find Breakouts
            <span className="text-orange-500"> Before </span>
            The Crowd
          </h1>

          <p className="text-zinc-400 text-lg mt-6 max-w-xl">
            Real-time AI scanner detecting trend breakouts,
            volume spikes, and momentum moves across the crypto market.
          </p >

          <div className="flex gap-4 mt-10">
            <button className="bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-2xl font-semibold transition">
              Start Scanning
            </button>

            <button className="border border-zinc-700 hover:border-zinc-500 px-6 py-3 rounded-2xl text-zinc-300 hover:text-white transition">
              Live Market
            </button>
          </div>
        </div>

        {/* Chart Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-orange-500/20 blur-3xl"></div>

          <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-6 h-[420px] overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-zinc-400 text-sm">
                  TONUSDT
                </div>

                <div className="text-3xl font-bold">
                  $2.55
                </div>
              </div>

              <div className="text-green-400 text-xl font-semibold">
                +14.2%
              </div>
            </div>

            <div className="h-full rounded-2xl bg-gradient-to-b from-orange-500/10 to-transparent border border-zinc-800 flex items-center justify-center text-zinc-500">
              Trading Chart Coming Soon
            </div>
          </div>
        </div>
      </section>

      {/* AI Radar */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold">
              Live AI Radar
            </h2>

            <p className="text-zinc-400 mt-2">
              Coins currently breaking trend resistance
            </p >
          </div>

          <button className="text-orange-400 hover:text-orange-300">
            View All →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              symbol: "TONUSDT",
              type: "Trend Breakout",
              score: 92,
              change: "+14.2%",
            },
            {
              symbol: "PEPEUSDT",
              type: "Volume Spike",
              score: 88,
              change: "+22.4%",
            },
            {
              symbol: "SOLUSDT",
              type: "Momentum Breakout",
              score: 84,
              change: "+9.8%",
            },
          ].map((coin) => (
            <div
              key={coin.symbol}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-orange-500/50 transition cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">
                    {coin.symbol}
                  </div>

                  <div className="text-zinc-400 mt-1">
                    {coin.type}
                  </div>
                </div>

                <div className="text-green-400 font-bold text-xl">
                  {coin.change}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm text-zinc-400 mb-2">
                  <span>AI Score</span>
                  <span>{coin.score}/100</span>
                </div>

                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: `${coin.score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}