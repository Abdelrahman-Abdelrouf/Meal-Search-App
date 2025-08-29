<template>
<div class="letter-nav flex justify-center items-center gap-3 my-7 text-gray-600  text-xl">
    <button v-for="letter in letters" :key="letter" @click="getMealsByLetter(letter)" class="hover:text-red-400 focus:text-red-600">{{ letter }}</button>
</div>

<div class="search-results flex flex-wrap gap-10 justify-center my-12">
    <div v-for="meal in meals" :key="meal.idMeal" class="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center w-full sm:w-80 max-w-xs transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
        <img :src="meal.strMealThumb" :alt="meal.strMeal" class="w-full h-64 object-cover rounded-lg mb-4" />
        <p class="text-xl font-semibold mb-2">{{ meal.strMeal }}</p>
        <p class="text-gray-500 mb-4">{{ meal.strCategory }}</p>
        <a :href="meal.strYoutube" target="_blank" class="bg-red-400 text-white px-4 py-2 rounded shadow hover:bg-red-500 transition">Watch on YouTube</a>
    </div>
</div>
</template>

<script setup>


import { ref, computed } from 'vue'
import store from '../store'

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('')
const meals = computed(() => store.state.searchedMeals)

function getMealsByLetter(letter) {
    store.dispatch('fetchMealsByLetter', letter)
}



</script>



<style></style>