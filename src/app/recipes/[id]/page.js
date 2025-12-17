'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db, storage } from '../../../lib/firebase';
import { useAuth } from '../../../context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import DeleteButton from '../../../components/DeleteButton';
import { toast } from 'react-hot-toast';

export default function RecipeDetailPage() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const params = useParams();
  const router = useRouter();
  const recipeId = params.id;

  useEffect(() => {
    fetchRecipe();
  }, [recipeId]);

  const fetchRecipe = async () => {
    try {
      const docRef = doc(db, 'recipes', recipeId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setRecipe({ id: docSnap.id, ...docSnap.data() });
      } else {
        toast.error('Recipe not found');
        router.push('/recipes');
      }
    } catch (error) {
      console.error('Error fetching recipe:', error);
      toast.error('Failed to load recipe');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      // Delete image from storage if exists
      if (recipe.imageUrl) {
        const imageRef = ref(storage, recipe.imageUrl);
        try {
          await deleteObject(imageRef);
        } catch (error) {
          console.log('Error deleting image:', error);
        }
      }

      // Delete recipe document
      await deleteDoc(doc(db, 'recipes', recipeId));
      toast.success('Recipe deleted successfully');
      router.push('/profile');
    } catch (error) {
      console.error('Error deleting recipe:', error);
      toast.error('Failed to delete recipe');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
      </div>
    );
  }

  if (!recipe) {
    return null;
  }

  const isOwner = user && user.uid === recipe.userId;
  const totalTime = Number(recipe.prepTime || 0) + Number(recipe.cookTime || 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Recipe Image */}
        <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
          {recipe.imageUrl ? (
            <Image
              src={recipe.imageUrl}
              alt={recipe.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
              <span className="text-white text-9xl">🍽️</span>
            </div>
          )}
        </div>

        {/* Recipe Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-gray-500">{recipe.title}</h1>
              <p className="text-gray-600 text-lg">{recipe.description}</p>
            </div>
            {isOwner && (
              <div className="flex gap-2">
                <Link
                  href={`/recipes/${recipeId}/edit`}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition"
                >
                  Edit
                </Link>
                <DeleteButton onDelete={handleDelete} itemName="recipe" />
              </div>
            )}
          </div>

          <div className="flex items-center text-gray-600 mb-4">
            <span className="mr-2">👤</span>
            <span>By {recipe.userName || 'Anonymous'}</span>
          </div>

          {/* Recipe Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b">
            {recipe.prepTime && (
              <div className="text-center">
                <p className="text-gray-500 text-sm">Prep Time</p>
                <p className="font-semibold text-gray-500">{recipe.prepTime} min</p>
              </div>
            )}
            {recipe.cookTime && (
              <div className="text-center">
                <p className="text-gray-500 text-sm">Cook Time</p>
                <p className="font-semibold text-gray-500">{recipe.cookTime} min</p>
              </div>
            )}
            {totalTime > 0 && (
              <div className="text-center">
                <p className="text-gray-500 text-sm">Total Time</p>
                <p className="font-semibold text-gray-500">{totalTime} min</p>
              </div>
            )}
            {recipe.servings && (
              <div className="text-center">
                <p className="text-gray-500 text-sm">Servings</p>
                <p className="font-semibold text-gray-500">{recipe.servings}</p>
              </div>
            )}
          </div>

          {/* Category and Difficulty */}
          <div className="flex gap-2 mt-4">
            {recipe.category && (
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                {recipe.category}
              </span>
            )}
            {recipe.difficulty && (
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {recipe.difficulty}
              </span>
            )}
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-500">Ingredients</h2>
          <ul className="space-y-2">
            {recipe.ingredients?.map((ingredient, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                <span className='text-gray-500'>
                  {ingredient.quantity && ingredient.unit ? (
                    <strong>{ingredient.quantity} {ingredient.unit}</strong>
                  ) : ingredient.quantity ? (
                    <strong>{ingredient.quantity}</strong>
                  ) : null}
                  {' '}{ingredient.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-500">Instructions</h2>
          <ol className="space-y-4">
            {recipe.steps?.map((step, index) => (
              <li key={index} className="flex">
                <span className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  {index + 1}
                </span>
                <p className="pt-1 text-gray-500">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}