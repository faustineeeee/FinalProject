<template>
    <div class="container-fluid py-5" style="background-color: #f5f5f5">
    <div style="background-color: #ffffff" class="p-5 m-auto signup-form">
      <div class="text-center">
        <img src="../../assets/images/Vector.png" alt="Logo" />
        <h2 class="mt-4">Create your account</h2>
        <p>Enter your details to use all the app features.</p>
      </div>
      <form class="mt-3" @submit.prevent="register">
        <div class="row">
          <div class="col-md-6"> 
            <base-input type="text" identity="firstname" placeholder="Ex:Jack" label="Firstname" v-model="signupData.firstname"></base-input>
          </div>
          <div class="col-md-6">
            <base-input type="text" identity="lastname" placeholder="Ex: Daniel" label="Lastname" v-model="signupData.lastname"></base-input>
          </div>
        </div>
        <div class="my-4">
          <base-input type="text" identity="username" placeholder="Your username" label="Username" v-model="signupData.username"></base-input>
        </div>
        <div class="my-4">
          <base-input type="text" identity="email" placeholder="Your email address" label="Email" v-model="signupData.email"></base-input>
        </div>
        <div class="my-4">
          <base-input type="text" identity="password" placeholder="Your password" label="Password" v-model="signupData.password" @keyInput="passwordCheck"></base-input>
          <p class="text-danger mt-1 fw-medium" style="font-size: 11px;" :style="{display: passwordStatusDisplay}">The password field must be at least 8 characters</p>
        </div>
        <div class="my-4">
          <base-input type="text" identity="confirmationPassword" placeholder="Same with password" label="Confirmation Password" v-model="signupData.confirmationPassword" @keyInput="confirmationPasswordCheck">
            <p class="text-danger mt-1 fw-medium" style="font-size: 11px;" :style="{display: confirmationPasswordDoesNotMatch}">The password confirmation does not match</p>
            <p class="text-success mt-1 fw-medium" style="font-size: 11px;" :style="{display: confirmationPasswordMatch}">The password confirmation does match</p>
          </base-input>
          <base-input type="file" identity="recipeImage" label="Profile Photo" isImage="true" @input="checkImage" v-model="signupData.imageLink">
            <div class="border pt-q mt-2 rounded-circle">
              <img :src="signupData.imageLink" class="rounded-circle" width="140" height="150" style="object-fit:cover" />
              <div class="text-center" style="translate: translateY(-24px)">
                <i class="fa-solid fa-camera fs-5 p-2 rounded-cicrlce bg-white"></i>
              </div>
            </div>
          </base-input>
        </div>
        <base-button class="login w-100 my-3">Register</base-button>
      </form>
      <div class="text-center mt-4">
        <p class="fw-semibold">
          Already have account?<span style="color: #4c4ddc"
            ><router-link class="text-decoration-none" to="/login"> Login</router-link></span
          >
        </p>
      </div>
    </div>
  </div>
</template>
<script setup></script>