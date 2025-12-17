'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../../../../lib/firebase';
import { useAuth } from '../../../../context/AuthContext';
import RecipeForm from '../../../../components/RecipeForm';
import ProtectedRoute from '../../../../components/ProtectedRoute';
import { toast } from 'react-hot-toast';

function EditRecipeContent() {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
        const recipeData = { id: docSnap.id, ...docSnap.data() };
        
        // Check if user is the owner
        if (recipeData.userId !== user.uid) {
          toast.error('You can only edit your own recipes');
          router.push('/recipes');
          return;
        }
        
        setRecipe(recipeData);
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

  const handleSubmit = async (formData, newImage) => {
    setSubmitting(true);

    try {
      let imageUrl = recipe.imageUrl;

      // Convert new image to base64 if provided
      if (newImage) {
        imageUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(newImage);
        });
      }


      // Update recipe in Firestore
      const recipeRef = doc(db, 'recipes', recipeId);
      await updateDoc(recipeRef, {
        ...formData,
        imageUrl,
        updatedAt: serverTimestamp()
      });

      toast.success('Recipe updated successfully!');
      router.push(`/recipes/${recipeId}`);
    } catch (error) {
      console.error('Error updating recipe:', error);
      toast.error('Failed to update recipe. Please try again.');
    } finally {
      setSubmitting(false);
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

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Edit Recipe</h1>
      {submitting ? (
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
        </div>
      ) : (
        <RecipeForm 
          initialData={recipe} 
          onSubmit={handleSubmit} 
          submitLabel="Update Recipe" 
        />
      )}
    </div>
  );
}

export default function EditRecipePage() {
  return (
    <ProtectedRoute>
      <EditRecipeContent />
    </ProtectedRoute>
  );
}