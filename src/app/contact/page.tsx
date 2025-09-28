export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto font-sans">
      <h1 className="font-heading text-5xl md:text-6xl text-center text-psychedelic-orange mb-12">
        Get In Touch
      </h1>
      <div className="bg-cream p-8 rounded-lg shadow-lg border border-psychedelic-turquoise/50">
        <p className="text-lg text-brand-black/80 mb-6 text-center">
          We'd love to hear from you! For bookings, press, or just to say hi, use the details below or send us a message.
        </p>
        
        <div className="mb-8">
          <h2 className="font-heading text-3xl text-psychedelic-turquoise mb-3">Contact Info:</h2>
          <p className="text-brand-black/90 text-lg mb-1">
            <strong>Booking:</strong> <a href="mailto:booking@nakedby9.example.com" className="hover:underline text-psychedelic-pink">booking@nakedby9.example.com</a>
          </p>
          <p className="text-brand-black/90 text-lg">
            <strong>General Inquiries:</strong> <a href="mailto:info@nakedby9.example.com" className="hover:underline text-psychedelic-pink">info@nakedby9.example.com</a>
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-lg font-medium text-psychedelic-green mb-1 font-heading">Full Name</label>
            <input type="text" name="name" id="name" className="mt-1 block w-full px-4 py-3 border border-brand-black/30 rounded-md shadow-sm focus:ring-psychedelic-pink focus:border-psychedelic-pink sm:text-sm bg-cream font-sans" />
          </div>
          <div>
            <label htmlFor="email" className="block text-lg font-medium text-psychedelic-green mb-1 font-heading">Email Address</label>
            <input type="email" name="email" id="email" className="mt-1 block w-full px-4 py-3 border border-brand-black/30 rounded-md shadow-sm focus:ring-psychedelic-pink focus:border-psychedelic-pink sm:text-sm bg-cream font-sans" />
          </div>
          <div>
            <label htmlFor="message" className="block text-lg font-medium text-psychedelic-green mb-1 font-heading">Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows={5} 
              className="mt-1 block w-full px-4 py-3 border border-brand-black/30 rounded-md shadow-sm focus:ring-psychedelic-pink focus:border-psychedelic-pink sm:text-sm bg-cream font-sans"
            ></textarea>
          </div>
          <div>
            <button 
              type="submit" 
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-xl font-medium text-white bg-psychedelic-purple hover:bg-psychedelic-pink transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-psychedelic-orange font-heading"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
} 