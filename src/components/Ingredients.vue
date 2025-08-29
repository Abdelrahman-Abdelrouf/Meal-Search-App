<template>

<div class="flex flex-row min-h-screen">
   
        <aside class="w-64 bg-red-50 p-6 border-r border-red-200 overflow-y-auto mt-6 mb-6 ml-15 rounded-xl shadow">
        <h2 class="text-2xl font-bold text-red-700 mb-4 text-center">Ingredients</h2>
        <div class="flex flex-col gap-2">
            <button
                v-for="ingredient in filteredIngredients"
                :key="ingredient.strIngredient"
                @click="getMealsByIngredient(ingredient.strIngredient)"
                class="bg-red-100 text-red-800 font-semibold py-2 px-3 rounded-lg shadow hover:bg-red-300 focus:bg-red-400 transition-all duration-200 w-full text-left"
            >
                {{ ingredient.strIngredient }}
            </button>
        </div>
    </aside>

    
    <main class="flex-1 p-8">
        <div class="search-results flex flex-wrap gap-10 justify-center">
            <div v-for="meal in meals" :key="meal.idMeal" class="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center w-full sm:w-80 max-w-xs transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <img :src="meal.strMealThumb" :alt="meal.strMeal" class="w-full h-64 object-cover rounded-lg mb-4" />
                <p class="text-xl font-semibold mb-2">{{ meal.strMeal }}</p>
            </div>
        </div>
    </main>
</div>

</template>

<script setup>


import { onMounted, computed } from 'vue'
import store from '../store'

const ingredients = computed(() => store.state.ingredients)
const allMeals = computed(() => store.state.searchedMeals)
const meals = computed(() => store.state.mealsByIngredient)


const filteredIngredients = computed(() => {
    if (!allMeals.value || !ingredients.value) return [];
    
    const mealIngredients = new Set();
    allMeals.value.forEach(meal => {
        for (let i = 1; i <= 20; i++) {
            const ing = meal[`strIngredient${i}`];
            if (ing && ing.trim()) mealIngredients.add(ing.trim().toLowerCase());
        }
    });
    return ingredients.value.filter(ing => mealIngredients.has(ing.strIngredient.toLowerCase()));
});

function getMealsByIngredient(ingredient) {
    store.dispatch('fetchMealsByIngredient', ingredient)
}

onMounted(() => {
    store.dispatch('fetchIngredients')
    store.dispatch('fetchSearchedMeals', '')
})

</script>


<style></style>