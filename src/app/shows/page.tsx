export default function ShowsPage() {
  const shows = [
    {
      date: "October 26, 2024",
      venue: "The Void",
      city: "Anytown, USA",
      details: "Doors at 8:00 PM. Special guests: The Cosmic Swirls.",
      ticketLink: "#",
      ticketLabel: "Get Tickets",
      posterPlaceholderColor: "bg-psychedelic-orange/30",
      borderColor: "border-psychedelic-green/70",
      titleColor: "text-psychedelic-green",
      status: null,
    },
    {
      date: "November 15, 2024",
      venue: "Psychedelia Fest",
      city: "Otherville, CA",
      details: "Main Stage @ 9:00 PM. Full festival lineup TBA.",
      ticketLink: "#",
      ticketLabel: "View Festival Lineup",
      posterPlaceholderColor: "bg-psychedelic-pink/30",
      borderColor: "border-psychedelic-orange/70",
      titleColor: "text-psychedelic-orange",
      status: null,
    },
    {
      date: "December 5, 2024",
      venue: "The Dream Palace",
      city: "Big City, NY",
      details: "An intimate evening. Special acoustic set + new songs.",
      ticketLink: undefined,
      ticketLabel: "",
      posterPlaceholderColor: "bg-psychedelic-green/30",
      borderColor: "border-psychedelic-blue/70",
      titleColor: "text-psychedelic-blue",
      status: "Sold Out",
      statusColor: "text-red-500",
    },
    // Add more shows here
  ];

  return (
    <div className="font-sans">
      <h1 className="font-heading text-5xl md:text-6xl text-center text-psychedelic-purple mb-12">
        Upcoming Shows
      </h1>
      {shows.length > 0 ? (
        <div className="space-y-10">
          {shows.map((show, index) => (
            <div 
              key={index} 
              className={`p-6 rounded-xl shadow-xl flex flex-col md:flex-row items-stretch gap-6 md:gap-8 border-2 ${show.borderColor} bg-cream`}
            >
              {/* Poster Art Placeholder */}
              <div className={`w-full md:w-1/3 lg:w-1/4 aspect-[3/4] ${show.posterPlaceholderColor} rounded-lg flex items-center justify-center text-brand-black/50 text-center p-4`}>
                Show Poster <br/> (e.g., March 14th Poster)
              </div>
              {/* Show Details */}
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                  <h2 className={`font-heading text-3xl lg:text-4xl ${show.titleColor} mb-1`}>{show.date}</h2>
                  <h3 className="font-heading text-2xl lg:text-3xl text-brand-black mb-1">{show.venue}</h3>
                  <p className="text-lg text-brand-black/80 mb-3">{show.city}</p>
                  <p className="text-brand-black/70 mb-4 text-sm md:text-base">{show.details}</p>
                </div>
                <div>
                  {show.status ? (
                    <p className={`font-heading text-2xl ${show.statusColor || 'text-brand-black'}`}>{show.status}</p>
                  ) : (
                    <a 
                      href={show.ticketLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-psychedelic-pink hover:bg-psychedelic-purple text-white font-heading text-xl px-8 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg"
                    >
                      {show.ticketLabel}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-xl text-brand-black/70 py-10">
          No upcoming shows at the moment. Check back soon or join our mailing list!
        </p>
      )}
      <p className="text-center mt-16 text-brand-black/70 font-heading text-2xl">
        Follow us for the latest announcements!
      </p>
    </div>
  );
} 