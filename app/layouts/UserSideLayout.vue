<template>
  <div>
    <nav class="font-inter">
      <div class="flex justify-between items-center p-3">
        <div>
          <img class="w-35 cursor-pointer" :src="UserNavbarImage" alt="" />
        </div>
        <!--Navigation links-->
        <div class="flex gap-5">
          <NuxtLink to="/user">Home</NuxtLink>
          <NuxtLink to="/user/cakeshop">Shop cakes</NuxtLink>
          <NuxtLink>Custom cake</NuxtLink>
          <NuxtLink>My orders</NuxtLink>
        </div>
        <div class="p-2">
          <button class="flex items-center gap-2 cursor-pointer">
            [Name] <Icon name="heroicons:arrow-down" size="20" />
          </button>
        </div>
      </div>
    </nav>

    <slot />

    <footer></footer>
  </div>
</template>

<script setup lang="js">
import UserNavbarImage from "@/assets/image/Navbar.png";
</script>
