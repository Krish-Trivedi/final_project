import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to RecipeHub</h1>
          <p className="text-xl mb-8">
            Discover, share, and enjoy delicious recipes from our community
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/recipes"
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Browse Recipes
            </Link>
            <Link
              href="/register"
              className="bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-800 transition border-2 border-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-300">Why RecipeHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">📖</div>
              <h3 className="text-xl font-bold mb-2 text-gray-300">Browse Recipes</h3>
              <p className="text-gray-600">
                Explore thousands of recipes shared by our community members
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">✍️</div>
              <h3 className="text-xl font-bold mb-2 text-gray-300">Share Your Recipes</h3>
              <p className="text-gray-600">
                Upload your favorite recipes and share them with the world
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2 text-gray-300">Join Community</h3>
              <p className="text-gray-600">
                Connect with food lovers and discover new culinary adventures
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Cooking?</h2>
          <p className="text-xl mb-8">
            Join RecipeHub today and start sharing your culinary creations!
          </p>
          <Link
            href="/register"
            className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
}