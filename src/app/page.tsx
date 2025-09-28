import Image from "next/image";

export default function HomePage() {
  return (
    <div className="space-y-16 font-sans bg-neutral-950 text-stone-300">
      {/* Hero Section - Updated with Logo */}
      <section className="relative text-center py-24 md:py-32 bg-neutral-900 rounded-lg flex justify-center items-center">
        {/* Background Image and Tint */}
        <div className="absolute inset-0 z-0"> {/* z-0 or z-[-1] to ensure it's behind content */}
          <Image
            src="/images/hero-picture.jpg"
            alt="Band performing live"
            layout="fill"
            objectFit="cover"
            className="rounded-lg" // Ensure the image also has rounded corners if the section does
          />
          <div className="absolute inset-0 bg-black/50 rounded-lg"></div> {/* Tint overlay */}
        </div>
        
        {/* Ensure content is above the background/tint */}
        <div className="relative z-10 w-full max-w-3xl px-4"> {/* z-10 to ensure content is on top */}
          <Image
            src="/images/text-logo.png"
            alt="Naked By 9 Band Logo"
            width={1200} // Provide an appropriate width
            height={400} // Provide an appropriate height based on aspect ratio
            layout="responsive"
            priority // Load the logo quickly
          />
        </div>
      </section>

      {/* Upcoming Shows Preview */}
      <section className="p-6 rounded-lg">
        <h2 className="font-ramona text-4xl md:text-5xl mb-6 text-center text-stone-200">
          Upcoming Shows
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder Show 1 */}
          <div className="border border-neutral-700 p-4 rounded-md hover:shadow-lg transition-shadow bg-neutral-800">
            <h3 className="font-ramona text-2xl text-white">Oct 26, 2024</h3>
            <p className="text-stone-300">The Void, Anytown</p>
            <a href="#" className="text-white hover:text-stone-300 hover:underline mt-2 inline-block">
              Get Tickets
            </a>
          </div>
          {/* Placeholder Show 2 */}
          <div className="border border-neutral-700 p-4 rounded-md hover:shadow-lg transition-shadow bg-neutral-800">
            <h3 className="font-ramona text-2xl text-white">Nov 15, 2024</h3>
            <p className="text-stone-300">Psychedelia Fest, Otherville</p>
            <a href="#" className="text-white hover:text-stone-300 hover:underline mt-2 inline-block">
              Get Tickets
            </a>
          </div>
          <div className="border border-neutral-700 p-4 rounded-md hover:shadow-lg transition-shadow bg-neutral-800 md:col-span-2 lg:col-span-1 flex flex-col items-center justify-center">
            <a href="/shows" className="font-ramona text-white hover:text-stone-300 hover:underline text-xl">
              See All Shows &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Latest Release or News Section */}
      <section className="bg-neutral-800 p-8 rounded-lg">
        <h2 className="font-ramona text-4xl md:text-5xl mb-6 text-center text-stone-200">
          Latest Release
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/3">
            <div className="aspect-square rounded-md flex items-center justify-center overflow-hidden relative bg-neutral-700">
              <Image
                src="/images/album-art.jpg"
                alt="Album Art for Echoes in Cream"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h3 className="font-ramona text-4xl text-stone-100 mb-3">"Echoes in Cream" - Out Now!</h3>
            <p className="text-stone-300 mb-4">
              Our new EP is available on all streaming platforms. Dive into the dreamscape.
            </p>
            <div className="space-x-4">
              <a href="#" className="bg-white text-black hover:bg-stone-300 px-6 py-3 rounded-md transition-colors text-lg">
                Listen Now
              </a>
              <a href="/merch" className="border border-white text-white hover:bg-white hover:text-black px-6 py-3 rounded-md transition-colors text-lg">
                Buy Vinyl
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section className="bg-neutral-900 p-6 md:p-8 rounded-lg">
        <h2 className="font-ramona text-4xl md:text-5xl mb-6 text-center text-stone-200">
          Watch Our Latest Video
        </h2>
        <div className="aspect-video rounded-lg flex items-center justify-center overflow-hidden bg-black">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/hTWKbfoikeg"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Band Story/Bio (Brief) */}
      <section className="text-center bg-neutral-900 p-6 md:p-8 rounded-lg">
        <h2 className="font-ramona text-4xl md:text-5xl mb-4 text-white">
          About Naked By 9
        </h2>
        <p className="text-lg text-stone-300 max-w-2xl mx-auto">
          Naked By 9 crafts dreamy, psychedelic rock landscapes designed to transport you. 
          Inspired by 60s vibes and modern echoes, we make music for the mind and soul.
        </p>
      </section>

      {/* Merch Teaser */}
      <section className="bg-neutral-800 p-8 rounded-lg">
        <h2 className="font-ramona text-4xl md:text-5xl mb-6 text-center text-white">
          Get Your Gear
        </h2>
        <div className="grid md:grid-cols-3 gap-6 items-center">
          {/* Placeholder Merch Item 1 */}
          <div className="border border-neutral-700 p-4 rounded-md bg-neutral-900 text-center">
            <div className="w-full h-48 rounded-md mb-2 flex items-center justify-center relative overflow-hidden bg-neutral-700">
              <Image
                src="/images/shirt.png"
                alt="Swirl Logo Tee"
                layout="fill"
                objectFit="contain"
              />
            </div>
            <h3 className="font-ramona text-2xl text-stone-200">Swirl Logo Tee</h3>
            <p className="text-stone-300">$25.00</p>
          </div>
          {/* Placeholder Merch Item 2 */}
          <div className="border border-neutral-700 p-4 rounded-md bg-neutral-900 text-center">
            <div className="w-full h-48 rounded-md mb-2 flex items-center justify-center relative overflow-hidden bg-neutral-700">
              <Image
                src="/images/show1-poster.jpeg"
                alt="Psychedelic Show Poster"
                layout="fill"
                objectFit="contain"
              />
            </div>
            <h3 className="font-ramona text-2xl text-stone-200">Psychedelic Show Poster</h3>
            <p className="text-stone-300">$15.00</p>
          </div>
          <div className="text-center md:col-start-2 md:col-span-1 lg:col-start-3">
            <a href="/merch" className="font-ramona bg-white text-black hover:bg-stone-300 px-8 py-4 rounded-md transition-colors text-2xl">
              Visit Merch Store
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
