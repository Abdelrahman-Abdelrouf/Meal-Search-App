import {createRouter,createWebHistory}from 'vue-router'
import Search from '../src/components/Search.vue'
import Letters from '../src/components/Letters.vue'
import Ingredients from '../src/components/Ingredients.vue'



const routes =[
    {
        path:'/',
        name:'home',
        component:Search
        },
        {
            path:'/letters/:letter',
            name:'byLetters',
            component:Letters
        },
        {
            path:'/ingredients',
            name:'ingredients',
            component:Ingredients
        }
    

]

const router = createRouter({
    history:createWebHistory(),
    routes,
})

export default router