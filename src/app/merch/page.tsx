export default function MerchPage() {
  return (
    <div className="font-sans">
      <h1 className="font-heading text-5xl md:text-6xl text-center text-psychedelic-pink mb-12">
        Merchandise
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Placeholder Merch Item 1 */}
        <div className="border border-psychedelic-blue/50 p-6 rounded-lg bg-cream shadow-lg text-center flex flex-col">
          <div className="w-full aspect-square bg-psychedelic-orange/30 rounded-md mb-4 flex items-center justify-center">
            <p className="text-brand-black/70">Swirl Logo T-Shirt Image</p>
          </div>
          <div className="flex-grow flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-3xl text-psychedelic-blue mb-2">Swirl Logo Tee</h2>
              <p className="text-xl text-brand-black/90 mb-3 font-sans">$25.00</p>
            </div>
            <button className="font-heading text-lg bg-psychedelic-green hover:bg-psychedelic-purple text-white px-6 py-3 rounded-md transition-colors w-full mt-4">
              Add to Cart
            </button>
          </div>
        </div>

        {/* Placeholder Merch Item 2 */}
        <div className="border border-psychedelic-green/50 p-6 rounded-lg bg-cream shadow-lg text-center flex flex-col">
          <div className="w-full aspect-square bg-psychedelic-pink/30 rounded-md mb-4 flex items-center justify-center">
            <p className="text-brand-black/70">Album Vinyl Image</p>
          </div>
          <div className="flex-grow flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-3xl text-psychedelic-green mb-2">"Echoes in Cream" Vinyl</h2>
              <p className="text-xl text-brand-black/90 mb-3 font-sans">$30.00</p>
            </div>
            <button className="font-heading text-lg bg-psychedelic-orange hover:bg-psychedelic-purple text-white px-6 py-3 rounded-md transition-colors w-full mt-4">
              Add to Cart
            </button>
          </div>
        </div>

        {/* Placeholder Merch Item 3 */}
        <div className="border border-psychedelic-purple/50 p-6 rounded-lg bg-cream shadow-lg text-center flex flex-col">
          <div className="w-full aspect-square bg-psychedelic-turquoise/30 rounded-md mb-4 flex items-center justify-center">
            <p className="text-brand-black/70">Psychedelic Poster Image</p>
          </div>
          <div className="flex-grow flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-3xl text-psychedelic-purple mb-2">Limited Edition Poster</h2>
              <p className="text-xl text-brand-black/90 mb-3 font-sans">$15.00</p>
            </div>
            <button className="font-heading text-lg bg-psychedelic-pink hover:bg-psychedelic-blue text-white px-6 py-3 rounded-md transition-colors w-full mt-4">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <p className="text-center mt-12 text-brand-black/70 font-heading text-xl">
        More merch coming soon! For now, find us at shows or contact us.
      </p>
    </div>
  );
} 