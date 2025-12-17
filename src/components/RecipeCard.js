import Link from 'next/link';
import Image from 'next/image';

export default function RecipeCard({ recipe }) {
  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full">
        <div className="relative h-48 w-full bg-gray-200">
          {recipe.imageUrl ? (
            <Image
              src={recipe.imageUrl}
              alt={recipe.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500">
              <span className="text-white text-6xl">🍽️</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
            {recipe.title}
          </h3>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {recipe.description || 'No description available'}
          </p>

          <div className="flex items-center text-sm text-gray-500 mb-2">
            <span className="mr-1">👤</span>
            <span className="truncate">{recipe.userName || 'Anonymous'}</span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center">
              <span className="mr-1">⏱️</span>
              <span>{totalTime > 0 ? `${totalTime} min` : 'N/A'}</span>
            </div>

            {recipe.difficulty && (
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {recipe.difficulty}
              </span>
            )}
          </div>

          {recipe.category && (
            <div className="mt-3">
              <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">
                🍽️ {recipe.category}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}