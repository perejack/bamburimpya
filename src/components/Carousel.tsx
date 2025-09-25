const heroImage = '/images/hero-background.jpeg';

export default function Hero() {
  return (
    <div
      className="relative w-full h-[500px] md:h-[600px] bg-cover bg-center rounded-2xl shadow-2xl flex items-center justify-center text-center text-white"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/60 rounded-2xl"></div>
      <div className="relative z-10 p-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4" style={{ textShadow: '0 4px 10px rgba(0,0,0,0.6)' }}>
          Modern Manufacturing
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto" style={{ textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>
          State-of-the-art Cement Plants for a Stronger Future.
        </p>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out">
          Learn More
        </button>
      </div>
    </div>
  );
}