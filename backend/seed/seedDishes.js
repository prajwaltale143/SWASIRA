// SWASIRA breakfast seed data
// Existing database structure preserved; only existing fields populated.
// Nutrient values are approximate per typical serving: carbs/protein/healthy_fats in grams; calcium in mg.
// Vitamins lists commonly present vitamins/micronutrients, not laboratory measurements.
// Diet tags are conservative name-based classifications; verify the exact recipe, cooking fat, and accompaniments before use.
// Jain-friendly dishes must be prepared without onion, garlic, or root vegetables. Vegan dishes must contain no dairy, egg, honey, or other animal-derived ingredients.
// Allergens include only ingredients evident from the dish name; verify complete recipes before use.
// suited_conditions remains empty because medical suitability requires reviewed recipes and clinical validation.

const dishes = [
  {
    "name": "Missi Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Besan Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Paratha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 50,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Paneer Paratha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)",
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 250,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Makki Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Punjab",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Bajra Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Besan Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Makki Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Khichdi",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sattu Drink",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Haryana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Siddu",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Babru",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Patande",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chana Madra",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 125,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Mandua Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Himachal Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Mandua Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Gahat Paratha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Jhangora Porridge",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Aloo Ke Gutke",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Bhatt Ki Churkani",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Chainsoo",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttarakhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Sattu Paratha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 43,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Poha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Bedmi Puri",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "B-complex",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Chana Ghugni",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Besan Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Uttar Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Bajra Khichdi",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Bajra Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Rab",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 180,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Gatte Ki Sabzi with Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Methi Thepla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 50,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Rajasthan",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Poha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Besan Chilla",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Stuffed Paratha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Sprouts Chaat",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Paneer Bhurji",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Delhi",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 250,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Girda Roti",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Jammu and Kashmir",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Kalari Kulcha",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Jammu and Kashmir",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Haakh with Rice",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Jammu and Kashmir",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Traditional Kashmiri Bread",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Jammu and Kashmir",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "North India",
    "state": "Jammu and Kashmir",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Kanda Poha",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 24,
      "protein": 15,
      "vitamins": "A, D, B12, choline",
      "calcium": 70,
      "healthy_fats": 9
    },
    "suited_conditions": []
  },
  {
    "name": "Kanda Batata Poha",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 24,
      "protein": 15,
      "vitamins": "A, D, B12, choline",
      "calcium": 70,
      "healthy_fats": 9
    },
    "suited_conditions": []
  },
  {
    "name": "Thalipeeth",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sabudana Khichdi",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Ghavan",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Amboli",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Pithla Bhakri",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Misal",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Dadpe Pohe",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Sprouts Usal",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Nachni Satva",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Jowar Bhakri with Vegetable Curry",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 40,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Dhirde",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Appe",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Maharashtra",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Thepla",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Handvo",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Khaman Dhokla",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Methi Muthiya",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 50,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Bajra Rotla",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dhokla",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sev Khamani",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Khichu",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sprouts Chaat",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Gujarat",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sanna",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Goan Poee",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Amboli",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Nachni Satva",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Bhaji with Bread",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 50,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Porridge",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Goa",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Bhakri",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Nachni Preparations",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Bhaji",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Traditional Millet Roti",
    "meal_slot": "breakfast",
    "region": "West India",
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Adai",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Ven Pongal",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Kambu Koozh",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Paniyaram",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Millet Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Rava Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Thinai Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Uttapam",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Idiyappam",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Pesarattu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Sundal",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Tamil Nadu",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Puttu with Kadala Curry",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 125,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Appam with Vegetable Stew",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Idiyappam",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Puttu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Ela Ada",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Oats Porridge",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Green Gram Curry with Puttu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Kanji with Green Gram",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Kerala",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Neer Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Akki Roti",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Rava Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Uppittu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Maddur Vada",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "B-complex",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Millet Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Avalakki",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Ambli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Set Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Idli with Sambar",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Karnataka",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Pesarattu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Upma Pesarattu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Sangati",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Atukula Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Dibba Rotti",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Minapa Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Pesara Punugulu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 33,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Millet Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Andhra Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Sarva Pindi",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Pesarattu",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Jonna Roti",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Atukula Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Ragi Sangati",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Idli",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Millet Upma",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Pesara Pappu Dosa",
    "meal_slot": "breakfast",
    "region": "South India",
    "state": "Telangana",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chirer Pulao",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Chire Doi",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Suji",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Roti with Vegetable Curry",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 50,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Ghugni",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Khichdi",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Dalia",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "West Bengal",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chakuli Pitha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Manda Pitha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 24,
      "protein": 15,
      "vitamins": "A, D, B12, choline",
      "calcium": 70,
      "healthy_fats": 9
    },
    "suited_conditions": []
  },
  {
    "name": "Enduri Pitha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Chuda Kadamba",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Dahi Chuda",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 250,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Dalma",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Suji Porridge",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Odisha",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Sattu Paratha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 43,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chana Ghugni",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Chura Dahi",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 250,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Litti",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Dal Pitha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Sattu Drink",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Dalia",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Bihar",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Dhuska",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chilka Roti",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Madua Roti",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Sattu Drink",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Pitha",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Rice Porridge",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chana Ghugni",
    "meal_slot": "breakfast",
    "region": "East India",
    "state": "Jharkhand",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Jolpan",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chira Doi Gur",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Komal Saul",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Bora Saul",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Sunga Saul",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Khichdi",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chira with Curd and Fruits",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Assam",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Milk"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 12,
      "vitamins": "B2, B12",
      "calcium": 250,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Khura",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Zan",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Thukpa",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Soup",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 70,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Buckwheat Pancakes",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Arunachal Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Chak Hao Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Singju",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chamthong",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, folate",
      "calcium": 55,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Kangshoi",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, folate",
      "calcium": 55,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Black Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Manipur",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Pumaloi",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Pukhlein",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "B-complex",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Jadoh",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Non-Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Soup",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 70,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Traditional Rice Preparations",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Meghalaya",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Bai",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Mizoram",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, folate",
      "calcium": 55,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Sawhchiar",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Mizoram",
    "diet_types": [
      "Non-Vegetarian"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chhangban",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Mizoram",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Mizoram",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Rice with Boiled Vegetables",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Mizoram",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Galho",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Nagaland",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Rice with Boiled Vegetables",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Nagaland",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Soup",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Nagaland",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 70,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Fermented Bamboo Shoot Preparations",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Nagaland",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Millet Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Nagaland",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Chakhwi",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Tripura",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chira-based Preparations",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Tripura",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Tripura",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Traditional Vegetable Preparations",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Tripura",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Rice with Green Vegetables",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Tripura",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 45,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Gundruk Soup",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, folate",
      "calcium": 55,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Thukpa",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sel Roti",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "B-complex",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Tibetan-style Vegetable Porridge",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "A, C, K, folate",
      "calcium": 60,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Buckwheat Pancakes",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Soup",
    "meal_slot": "breakfast",
    "region": "Northeast India",
    "state": "Sikkim",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 25,
      "protein": 7,
      "vitamins": "A, C, K, folate",
      "calcium": 70,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Indori Poha",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 52,
      "protein": 7,
      "vitamins": "B1, B3",
      "calcium": 30,
      "healthy_fats": 3
    },
    "suited_conditions": []
  },
  {
    "name": "Bhutte Ka Kees",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Dal Paniya",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sabudana Khichdi",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Dalia",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 35,
      "protein": 11,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Moong Dal Chilla",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Upma",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Sprouts Chaat",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Madhya Pradesh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 37,
      "protein": 13,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Chila",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 32,
      "protein": 13,
      "vitamins": "B-complex, folate",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Faraa",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, B-complex, folate",
      "calcium": 65,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Angakar Roti",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 48,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 35,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Bafauri",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 27,
      "protein": 16,
      "vitamins": "B-complex, folate, iron-related micronutrients",
      "calcium": 55,
      "healthy_fats": 5
    },
    "suited_conditions": []
  },
  {
    "name": "Muthia",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 38,
      "protein": 8,
      "vitamins": "B-complex",
      "calcium": 35,
      "healthy_fats": 14
    },
    "suited_conditions": []
  },
  {
    "name": "Rice Porridge",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B1, B3, folate",
      "calcium": 45,
      "healthy_fats": 4
    },
    "suited_conditions": []
  },
  {
    "name": "Vegetable Khichdi",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [],
    "nutrients": {
      "carbs": 42,
      "protein": 10,
      "vitamins": "A, C, K, folate",
      "calcium": 80,
      "healthy_fats": 6
    },
    "suited_conditions": []
  },
  {
    "name": "Traditional Millet Roti",
    "meal_slot": "breakfast",
    "region": "Central India",
    "state": "Chhattisgarh",
    "diet_types": [
      "Vegetarian",
      "Vegan",
      "Jain-friendly"
    ],
    "allergens": [
      "Gluten (wheat/barley; verify grain used)"
    ],
    "nutrients": {
      "carbs": 40,
      "protein": 8,
      "vitamins": "B-complex, magnesium-related micronutrients",
      "calcium": 25,
      "healthy_fats": 5
    },
    "suited_conditions": []
  }
];

async function seedDishes(DishModel) {
  const count = await DishModel.count();
  if (count === 0) {
    console.log(`[SEED] Seeding ${dishes.length} regional breakfast dishes...`);
    await DishModel.bulkCreate(dishes);
    console.log(`[SEED] Successfully seeded ${dishes.length} breakfast dishes.`);
  } else {
    console.log(`[SEED] Dishes table already contains ${count} records. Skipping seed.`);
  }
}

module.exports = {
  dishes,
  seedDishes,
};