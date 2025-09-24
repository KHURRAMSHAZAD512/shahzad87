export default function Services() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-6 text-green-700">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">🌐 Web Development</h3>
          <p className="text-gray-600">Fast and scalable websites tailored for your business.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">🎨 UI/UX Design</h3>
          <p className="text-gray-600">Beautiful, user-friendly interfaces for better experience.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
          <h3 className="font-semibold text-xl mb-2">🚀 Branding</h3>
          <p className="text-gray-600">Create strong brand identity with our creative solutions.</p>
        </div>
      </div>
    </section>
  );
}
