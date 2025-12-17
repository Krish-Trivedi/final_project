export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🍳 RecipeHub</h3>
            <p className="text-gray-400">
              Share your favorite recipes and discover new ones from our community.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="/recipes" className="text-gray-400 hover:text-white transition">
                  Browse Recipes
                </a>
              </li>
              <li>
                <a href="/recipes/add" className="text-gray-400 hover:text-white transition">
                  Add Recipe
                </a>
              </li>
              <li>
                <a href="/profile" className="text-gray-400 hover:text-white transition">
                  My Profile
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">
              Questions or feedback?
              <br />
              Email us at: hello@recipehub.com
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} RecipeHub. Created by Vraj, Krish, and Priya.</p>
        </div>
      </div>
    </footer>
  );
}