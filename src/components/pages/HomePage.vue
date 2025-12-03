<template>
    <!-- <div class="container">
        <NavBar/>
    </div> -->
    <!-- <div class="container"> -->
        <HeroBanner/>
    <!-- </div> -->
     <div class="container-fluid" style="background-color: white;">
            <div class="d-flex mt-2">
                <h4>Popular items</h4>
                <p style="color: teal; margin-left: 900px;">See All</p>
            </div>
            <div class="row">
                <div class="card mx-1 col-2" v-for="products in ProductsList" :key="products.id">
                    <img :src="products.imageLink" class="card-img-top" :alt="products.alt" style="width: auto; height: 200px;">
                    <div class="card-body">
                        <h5 class="card-title" style="color: teal;">{{products.price}}</h5>
                        <p class="card-text">{{products.name}}</p>
                        <div class="d-flex">
                            <p class="card-text">{{ products.size }}</p>
                            <div class="d-flex" style="margin-left: 70px;">
                                <i class="fa-regular fa-heart p-1"></i>
                                <p class="mx-2">{{ products.likes }}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card mx-1 col-1">
                    <p style="color: teal; font-size: 20px; margin-top: 170px;">See All Product</p>
                </div>
            </div>
            <div class="row">
                <h4 class="mt-2">Shop by brand</h4>
            </div>
                <div class="row ms-2 d-flex " v-for="brand in brandList" :key="brand.id">
                    <button type="button" class="btn brands-btn">{{ brand.brandName }}</button>
                </div>
            <div class="row mt-2">
                <h3>New Product</h3>
            </div>
            <div class="row">
                <div class="card mx-2 col-2" v-for="products in ProductsList" :key="products.id">
                    <img :src="products.imageLink" class="card-img-top" :alt="products.alt" style="width: auto; height: 200px;">
                    <div class="card-body">
                        <h5 class="card-title" style="color: teal;">{{products.price}}</h5>
                        <p class="card-text">{{products.name}}</p>
                        <div class="d-flex">
                            <p class="card-text">{{ products.size }}</p>
                            <div class="d-flex" style="margin-left: 70px;">
                                <i class="fa-regular fa-heart p-1"></i>
                                <p class="mx-2">{{ products.likes }}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card mx-1 col-1">
                    <p style="color: turquoise; font-size: 20px; margin-top: 170px;">See All Product</p>
               </div>
            </div>
        </div>
<WebFooter/>
</template>
<script setup>
import brandList from '@/brandList';
import WebFooter from '../footer/WebFooter.vue';
import HeroBanner from '../header/HeroBanner.vue';
import NavBar from '../header/NavBar.vue';
import ProductsList from '@/productsList';
</script>

<style scoped>
body, html {
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
}
</style>
