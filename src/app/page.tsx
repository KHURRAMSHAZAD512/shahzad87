export default function Home() {
  return (
    <section className="text-center">
      {/* Hero Section */}
      <div className="relative w-full h-[450px] mb-10 rounded-lg overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Nature"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 flex items-center justify-center">
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            🌍 Welcome to My Stylish Site
          </h1>
        </div>
      </div>

      {/* Intro */}
      <p className="text-gray-700 text-lg max-w-2xl mx-auto leading-relaxed">
        Ye ek **modern aur stylish Next.js project** hai jo Tailwind CSS ka use karta hai.  
        Explore karo aur dekhho hum kya services aur information provide karte hain.
      </p>
    </section>
  );
}
