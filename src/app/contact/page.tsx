export default function Contact() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold mb-6 text-red-700">Contact Us</h2>
      <form className="space-y-4 max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <input
          type="text"
          placeholder="Apna Naam"
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Apna Email"
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Apna Message"
          className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={4}
        ></textarea>
        <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-2 rounded shadow hover:opacity-90">
          Send
        </button>
      </form>
    </section>
  );
}
