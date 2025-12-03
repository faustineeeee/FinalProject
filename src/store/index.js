import { createStore } from "vuex"
import recipe from "./recipe"
import auth from "./auth"

const store = createStore ({
    modules: {
        recipe,
        auth,
    }
})

export default store