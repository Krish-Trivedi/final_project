'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { useAuth } from '../../../context/AuthContext';
import RecipeForm from '../../../components/RecipeForm';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { toast } from 'react-hot-toast';

function AddRecipeContent() {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleSubmit = async (formData, imageFile) => {
    setLoading(true);

    try {
      let imageDataUrl = '';

      // Convert image to base64 data URL if provided
      if (imageFile) {
        imageDataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
      }

      // Add recipe to Firestore with base64 image
      await addDoc(collection(db, 'recipes'), {
        ...formData,
        imageUrl: imageDataUrl, // Store base64 image directly
        userId: user.uid,
        userName: user.displayName || user.email,
        userEmail: user.email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });

      toast.success('Recipe added successfully!');
      router.push('/recipes');
    } catch (error) {
      console.error('Error adding recipe:', error);
      toast.error('Failed to add recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-500">Add New Recipe</h1>
      {loading ? (
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
        </div>
      ) : (
        <RecipeForm onSubmit={handleSubmit} submitLabel="Add Recipe" />
      )}
    </div>
  );
}

export default function AddRecipePage() {
  return (
    <ProtectedRoute>
      <AddRecipeContent />
    </ProtectedRoute>
  );
}