export function fetchIngredients({ commit }) {
    axiosClient.get('list.php?i=list')
        .then(response => {
            commit('setIngredients', response.data.meals)
        })
        .catch(error => {
            console.error('Error fetching ingredients:', error)
        })
}

export function fetchMealsByIngredient({ commit }, ingredient) {
    axiosClient.get(`filter.php?i=${ingredient}`)
        .then(response => {
            commit('setMealsByIngredient', response.data.meals)
        })
        .catch(error => {
            console.error('Error fetching meals by ingredient:', error)
        })
}

import axiosClient from '../axiosClient'
export function fetchSearchedMeals({commit}, name) {
    axiosClient.get(`search.php?s=${name}`)
        .then(response => {
            commit('setSearchedMeals', response.data.meals)
        })
        .catch(error => {
            console.error('Error fetching searched meals:', error)
        })
}

export function fetchMealsByLetter({ commit }, letter) {
    axiosClient.get(`search.php?f=${letter}`)
        .then(response => {
            commit('setSearchedMeals', response.data.meals)
        })
        .catch(error => {
            console.error('Error fetching meals by letter:', error)
        })
}