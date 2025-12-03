<template>
    <div class="container">
        <div class="row mt-2">
            <div class="col-2">
                <img src="../../assets/images/Logo Horizontal.png" alt="logo">
            </div>
            <div class="col-7">
                <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            </div>
            <template v-if="!isLogin">
                <div class="col-2">
                    <router-link to="/login">
                        <button type="button" class="btn btn-outline-success mx-1">Login</button>
                    </router-link>
                    <router-link to="/signup">
                        <button class="btn btn-success" type="button">Sign Up</button>
                    </router-link>
                </div>
            </template>
            <template v-else>
                <div class="col-2">
                    <>
                </div>
            </template>
            <div class="col-1">
                <select class="form-select" aria-label="EN">
                    <option selected>EN</option>
                    <option value="id">ID</option>
                </select>
            </div>
        </div>
    </div>
</template>

<script setup>
</script>

<style scoped>
  .container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
  }
</style>
