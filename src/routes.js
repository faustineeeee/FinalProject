import HomePage from "./components/pages/HomePage.vue";
import {createRouter, createWebHistory} from 'vue-router'
import SignupPage from "./components/pages/SignupPage.vue";
import LoginPage from "./components/pages/LoginPage.vue";


const routes = [
    {path: "/", name: "homePage", component: HomePage},
    {path: "/signup", name: "signup", component: SignupPage},
    {path: "/login", name: "login", component: LoginPage},
    // {path: "/recipe/:id", name: "detailPage", component: DetailPage},
    // {path: "/user/:component", name: "userPage", component: UserPage, beforeEnter: (to, from, next) => {
    //   checkAuth() ? next() : next({name:"login"});
    // }},

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// const checkAuth = () => {
//   const jwtCookie = Cookies.get("jwt");
//   const expirationDate = Cookies.get("tokenExpirationDate");
//   const userId = Cookies.get("UID");
//   if(jwtCookie) {
//     if( new Date().getTime() < +expirationDate) {
//       store.commit("auth/setToken", {
//         idToken: jwtCookie,
//         expiresIn: expirationDate
//       });
//       store.dispatch("auth/getUser", userId);
//       return true;
//     } else {
//       store.commit("auth/setUserLogout");
//       return false;
//     }
//   } else {
//     return false
//   }
// }
export default router