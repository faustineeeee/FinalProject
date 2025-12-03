import axios from "axios";
import recipes from "@/recipes";
const url = "https://recipes-e7c73-default-rtdb.firebaseio.com/recipes.json"

export default {
    namespaced: true,
    state() {
        return {
            recipes: [],
            recipeDetail: {}
        }
    },
    getters: {},
    mutations: {
        setRecipeData(state, payload) {
            state.recipes = payload
        },
        setRecipeDetail(state, payload) {
            state.recipeDetail = payload
        }
    },
    actions: {
        async uploadRecipeData({dispatch}) {
                for (const rcp of recipes) {
                    await axios.post(url, rcp)
                }
                await dispatch('postrecipe')
        },
        async getRecipeData({commit}) {
            try {
                const {data} = await axios.get ("https://recipes-e7c73-default-rtdb.firebaseio.com/recipes.json")
                const arr = []
                for (let key in data) {
                    arr.push({id: key, ...data[key]})
                }
                commit("setRecipeData", arr)
            } catch (err) {
                console.log(err)
            }
        },
        async getRecipeDetail ({commit}, payload) {
            try {
                const {data} = await axios.get(`https://recipes-e7c73-default-rtdb.firebaseio.com/recipes/${payload}.json`)
                commit("setRecipeDetail", data)
            } catch(err) {
            }
        }
    }
}