export default function Gallery() {
  const builds = [
    {
      title: 'The Grand Castle',
      description: 'Seat of the Northern Kingdom',
      image: 'https://images.pexels.com/photos/2416653/pexels-photo-2416653.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Wizard\'s Tower',
      description: 'Where magic is taught',
      image: 'https://images.pexels.com/photos/20787/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Medieval Market',
      description: 'Trade hub of the realm',
      image: 'https://images.pexels.com/photos/1470405/pexels-photo-1470405.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'The Battlefield',
      description: 'Where wars are won',
      image: 'https://images.pexels.com/photos/3568518/pexels-photo-3568518.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Kingdom Walls',
      description: 'Defensive fortifications',
      image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Sacred Temple',
      description: 'Home of the Clerics',
      image: 'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-100 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Player Builds & Kingdoms
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            See what our community has created. Your kingdom could be featured here next.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {builds.map((build, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-sm border-2 border-slate-700 hover:border-amber-600/50 transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={build.image}
                  alt={build.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-amber-100 mb-1">
                  {build.title}
                </h3>
                <p className="text-slate-300 text-sm">
                  {build.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
