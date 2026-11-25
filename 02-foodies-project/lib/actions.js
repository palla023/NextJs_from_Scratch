'use server';

import { redirect } from 'next/navigation';
import { saveMeal } from './meals';
import { revalidatePath } from 'next/cache';

export async function shareMeal(prevState, formData) {
  const image = formData.get('image');
  const meal = {
    title: String(formData.get('title') ?? '').trim(),
    summary: String(formData.get('summary') ?? '').trim(),
    instructions: String(formData.get('instructions') ?? '').trim(),
    image,
    creator: String(formData.get('name') ?? '').trim(),
    creator_email: String(formData.get('email') ?? '').trim(),
  };

  if (
    !meal.title ||
    !meal.summary ||
    !meal.instructions ||
    !meal.creator ||
    !meal.creator_email
  ) {
    return { error: 'All fields are required' };
  }

  if (!meal.creator_email.includes('@')) {
    return { error: 'Please enter a valid email address' };
  }

  if (!(image instanceof File) || !image.name) {
    return { error: 'Image is required' };
  }
  if (!image.type.startsWith('image/')) {
    return { error: 'Image must be an image file' };
  }
  if (image.size > 5 * 1024 * 1024) {
    return { error: 'Image must be less than 5MB' };
  }

    await saveMeal(meal);
    revalidatePath('/meals', 'layout');
    redirect('/meals');
}