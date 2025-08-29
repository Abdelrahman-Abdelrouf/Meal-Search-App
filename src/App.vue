<template>
  <div class="nav-bar   text-white px-20  py-4 flex justify-between items-center">
    <div class="logo">
      <img src="/logo.png" class="w-45 h-10 rounded-full cursor-pointer" alt="Logo">
    </div>
    <nav class="flex space-x-4 text-black font-medium  ">
  <router-link to="/" class="hover:bg-red-300 transition-all rounded-3xl px-4 py-2" active-class="bg-red-400 text-white">Search Meal</router-link>
  <router-link to="/letters/:letter" class="hover:bg-red-300 transition-all rounded-3xl px-4 py-2" active-class="bg-red-400 text-white">Meal by Letter</router-link>
  <router-link to="/ingredients" class="hover:bg-red-300 transition-all rounded-3xl px-4 py-2" active-class="bg-red-400 text-white">Meal by Ingredients</router-link>
  </nav>

  </div>
  
  <router-view />
</template>

<script setup>

</script>

<style scoped>

</style>
