import Link from 'next/link';

// Placeholder for social media icons - replace with actual icons later
const SocialLink = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer" className="hover:text-psychedelic-turquoise transition-colors">
    {label}
  </Link>
);

export default function Footer() {
  return (
    <footer className="py-8 px-4 md:px-8 border-t border-brand-black mt-12 font-sans">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Social Media Links */}
        <div className="flex space-x-4 justify-center md:justify-start">
          <SocialLink href="#" label="IG" />
          <SocialLink href="#" label="FB" />
          <SocialLink href="#" label="X" />
          <SocialLink href="#" label="YT" />
          <SocialLink href="#" label="SP" />
        </div>

        {/* Newsletter Signup */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-heading text-2xl mb-2 text-psychedelic-green">Join Our Mailing List</h3>
          <form className="flex">
            <input
              type="email"
              placeholder="your.email@example.com"
              className="px-3 py-2 border border-brand-black rounded-l-md focus:ring-psychedelic-pink focus:border-psychedelic-pink bg-cream placeholder-gray-500 font-sans"
            />
            <button
              type="submit"
              className="bg-psychedelic-pink hover:bg-psychedelic-purple text-white px-4 py-2 rounded-r-md transition-colors font-sans"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Copyright and additional links */}
        <div className="text-center md:text-right">
          <p className="text-sm">&copy; {new Date().getFullYear()} Naked By 9</p>
          <div className="mt-2 space-x-3">
            <Link href="/" className="text-sm hover:text-psychedelic-orange">Home</Link>
            <Link href="/shows" className="text-sm hover:text-psychedelic-orange">Shows</Link>
            <Link href="/merch" className="text-sm hover:text-psychedelic-orange">Merch</Link>
            <Link href="/contact" className="text-sm hover:text-psychedelic-orange">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
} 