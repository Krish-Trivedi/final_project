'use client';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import RecipeCard from '../../components/RecipeCard';
import ProtectedRoute from '../../components/ProtectedRoute';
import Link from 'next/link';

function ProfileContent() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchUserRecipes();
    }
  }, [user]);

  const fetchUserRecipes = async () => {
    try {
      const q = query(
        collection(db, 'recipes'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const recipesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRecipes(recipesData);
    } catch (error) {
      console.error('Error fetching user recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Profile</h1>
            <p className="text-gray-600 text-lg">{user?.displayName || user?.email}</p>
            <p className="text-gray-500">{user?.email}</p>
          </div>
          <div className="text-center bg-orange-100 rounded-lg p-6">
            <p className="text-4xl font-bold text-orange-600">{recipes.length}</p>
            <p className="text-gray-600 font-semibold">Recipes Shared</p>
          </div>
        </div>
      </div>

      {/* User's Recipes */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-3xl font-bold">My Recipes</h2>
        <Link
          href="/recipes/add"
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg transition font-semibold"
        >
          + Add Recipe
        </Link>
      </div>

      {recipes.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <p className="text-gray-600 text-lg mb-4">
            You haven't shared any recipes yet.
          </p>
          <Link
            href="/recipes/add"
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition font-semibold"
          >
            Share Your First Recipe
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}