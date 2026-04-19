const heritageCards = [
  {
    icon: 'ri-landscape-line',
    title: 'MOUNTAIN GROWN',
    subtitle: 'PREMIUM ELEVATION',
    desc: 'Our coffee grows at optimal altitudes in the pristine mountains of Bukidnon, where cool temperatures and rich volcanic soil create the perfect conditions for exceptional flavor development.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'SUSTAINABLE',
    subtitle: 'ECO-FRIENDLY FARMING',
    desc: 'We practice sustainable farming methods that protect our environment while producing the highest quality coffee. Every cup supports both our farmers and our beautiful landscape.',
  },
  {
    icon: 'ri-community-line',
    title: 'COMMUNITY',
    subtitle: 'LOCAL PARTNERSHIPS',
    desc: 'Our coffee connects you directly with local farming families who have perfected their craft over generations. Experience authentic Filipino coffee culture and hospitality.',
  },
];

const beanToCupSteps = [
  {
    num: '01',
    title: 'HARVEST',
    desc: 'Hand-picked at peak ripeness by experienced farmers who know exactly when each cherry is ready',
    image: 'https://bukidnon-coffee-tour-os9g.bolt.host/coffee/harvest.png',
  },
  {
    num: '02',
    title: 'PROCESS',
    desc: 'Carefully processed using traditional methods combined with modern techniques for optimal flavor',
    image: 'https://bukidnon-coffee-tour-os9g.bolt.host/coffee/beans-table.png',
  },
  {
    num: '03',
    title: 'ROAST',
    desc: 'Expertly roasted in small batches to bring out the unique characteristics of our mountain-grown beans',
    image: 'https://images.pexels.com/photos/2074122/pexels-photo-2074122.jpeg',
  },
];

export default function HeritageSection() {
  return (
    <section id="about" className="relative bg-gradient-to-b from-amber-900 to-amber-950">
      {/* Heritage Grounds */}
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold text-accent-100 mb-6">HERITAGE GROUNDS</h2>
            <div className="flex items-center justify-center mb-8">
              <div className="w-20 h-px bg-accent-400"></div>
              <div className="w-3 h-3 bg-accent-400 rounded-full mx-3"></div>
              <div className="w-20 h-px bg-accent-400"></div>
            </div>
            <p className="text-xl text-accent-200 max-w-3xl mx-auto leading-relaxed">
              For generations, the mountains of Bukidnon have nurtured some of the world's finest coffee. Our
              volcanic soil and perfect climate create beans with unmatched flavor and character.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {heritageCards.map((card) => (
              <div key={card.title} className="text-center">
                <div className="bg-white/5 backdrop-blur-md border border-primary-700/30 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group">
                  <div className="w-16 h-16 flex items-center justify-center bg-primary-600 rounded-full mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${card.icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-2xl font-bold text-accent-100 mb-2">{card.title}</h3>
                  <p className="text-accent-400 text-sm font-semibold tracking-widest mb-4">{card.subtitle}</p>
                  <p className="text-accent-200 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bean to Cup */}
      <div className="py-20 bg-gradient-to-b from-primary-900 to-primary-950">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-accent-100 mb-8">FROM BEAN TO CUP</h2>
            <p className="text-lg text-accent-200 max-w-2xl mx-auto">
              Experience the journey of our premium coffee from the mountain farms to your cup
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beanToCupSteps.map((step) => (
              <div key={step.num} className="relative group">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-40 sm:h-52 md:h-64 object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4 w-12 h-12 flex items-center justify-center bg-primary-600 rounded-full">
                    <span className="text-white font-bold text-lg">{step.num}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-accent-100 mb-4">{step.title}</h3>
                <p className="text-accent-200 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
