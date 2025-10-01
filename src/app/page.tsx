export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white rounded-2xl shadow-lg p-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Welcome to <span className="text-yellow-300">Book Depot</span>
        </h2>
        <p className="text-lg md:text-xl max-w-2xl">
          Discover thousands of books across all genres. Dive into stories,
          expand your knowledge, and find your next favorite read.
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-300 text-green-900 font-semibold rounded-lg shadow hover:bg-yellow-400 transition">
          Browse Collection
        </button>
      </section>

      {/* Popular Categories */}
      <section>
        <h3 className="text-3xl font-bold text-green-900 text-center mb-8">
          📚 Popular Categories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white border rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-2xl mb-2">📘 Novels</h4>
            <p className="text-gray-700">
              Explore timeless classics and modern bestsellers that transport you
              into different worlds.
            </p>
          </div>
          <div className="p-6 bg-white border rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-2xl mb-2">📖 Academic</h4>
            <p className="text-gray-700">
              Find textbooks, guides, and research materials to boost your
              learning journey.
            </p>
          </div>
          <div className="p-6 bg-white border rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-2xl mb-2">👧 Children's Books</h4>
            <p className="text-gray-700">
              Fun, colorful, and educational books that spark imagination in
              young readers.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-100 rounded-2xl p-10 text-center shadow">
        <h3 className="text-3xl font-bold text-green-900 mb-4">
          Visit Our Store Today!
        </h3>
        <p className="text-lg text-gray-700 mb-6">
          Experience the joy of reading — thousands of books waiting for you at
          Book Depot.
        </p>
        <button className="px-6 py-3 bg-green-800 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
}
