<template>


    <div class="search-bar flex flex-col items-center justify-center my-8">
        <input
        v-model="name"
        type="text"
        placeholder="Search for a meal..."
        class="border border-gray-300 rounded-lg px-4 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-red-400"
        @change="searchMeals"
        />
    </div>

    <div class="search-results flex flex-wrap gap-10 justify-center  my-12 ">
    <div v-for="meal in meals" :key="meal.idMeal" class="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center w-full sm:w-80 max-w-xs transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <img :src="meal.strMealThumb" :alt="meal.strMeal" class="w-full h-64 object-cover rounded-lg mb-4" />
            <p class="text-xl font-semibold mb-2">{{ meal.strMeal }}</p>
            <p class="text-gray-500 mb-4">{{ meal.strCategory }}</p>
            <a :href="meal.strYoutube" target="_blank" class="bg-red-400 text-white px-4 py-2 rounded shadow hover:bg-red-500 transition">Watch on YouTube</a>
        </div>
    </div>

</template>

<script setup>

import { ref, computed, onMounted } from 'vue'
import store from '../store'
const name = ref('')

const meals = computed(() => store.state.searchedMeals)

// ...existing code...

onMounted(() => {
    // Display meals from Vuex on page load (if any)
    if (!store.state.searchedMeals.length) {
        store.dispatch('fetchSearchedMeals', '')
    }
})

function searchMeals() {
    store.dispatch('fetchSearchedMeals', name.value)
}

</script>










<style></style>