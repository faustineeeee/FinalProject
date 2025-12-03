<script setup>
import WebFooter from './components/footer/WebFooter.vue';
import NavBar from './components/header/NavBar.vue';
import HomePage from './components/pages/HomePage.vue';
import { RouterView } from 'vue-router';
</script>

<template>
  <NavBar/>
    <div class="container">
      <HomePage/>
  </div>
  <!-- <router-view></router-view> -->
</template>

<style scoped>
body, html {
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
}
</style>