export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export enum HealthGoal {
  LOSE_WEIGHT = 'Lose Weight',
  BUILD_MUSCLE = 'Build Muscle',
  IMPROVE_ENDURANCE = 'Improve Endurance',
  GENERAL_WELLBEING = 'General Well-being',
  FLEXIBILITY = 'Increase Flexibility'
}

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  weight: number; // in kg
  goal: HealthGoal;
  dietaryPreferences?: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  duration?: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Meal {
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  name: string;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
  ingredients: string[];
}

export interface HealthPlan {
  title: string;
  summary: string;
  dailyCaloriesTarget: number;
  exercises: Exercise[];
  dietPlan: Meal[];
  wellnessTips: string[];
}
