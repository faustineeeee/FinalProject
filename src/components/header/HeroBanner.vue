<template>
    <div class="container-fluid position-relative p-0 hero-banner">
        <img src="../../assets/images/banner.jpg" alt="banner" class="bg-image">
        <div class="card position-absolute top-50 end-50" style="width: 18rem;">
            <div class="card-body">
                <h5 class="card-title">Ready to declutter you closet?</h5>
                <button type="button" class="btn btn-success">Shop Now</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero-banner {
  position: relative;
  margin-left: 0;
  width: 100vw;
  height: 400px; /* Sesuaikan tinggi jika diperlukan */
  /* margin-bottom: 80px; */
  box-sizing: border-box;
  overflow: hidden;
  margin-top: 50px;
}
.bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%; /* Pastikan gambar memenuhi lebar */
  height: 100%; /* Pastikan gambar memenuhi tinggi */
  object-fit: cover;
}
</style>