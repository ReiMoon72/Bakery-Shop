<template>
  <main class="font-inter p-2">
    <div>
      <!--Acts like an header-->
      <div class="p-7">
        <b class="font-DMSerifDisplay text-3xl"
          >Browse In All Different Products</b
        >
      </div>
      <!--Product Cards-->
      <div class="grid md:grid-cols-3 grid-cols-1 gap-3 place-items-center p-3">
        <div
          class="bg-vanilla w-fit p-2 rounded-md"
          v-for="p in productStore.productFiltering"
          :key="p.id"
        >
          <img class="w-60 rounded-md" :src="p.product_image" alt="" />
          <b class="text-[12px]">{{ p.product_name }}</b>
          <p class="text-[12px]">₱ {{ p.product_price }}</p>
          <p class="text-[12px]">{{ p.product_category }}</p>
          <button class="bg-honey w-full p-1.5 cursor-pointer rounded-md">
            View Product
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import { productBrowings } from "~/store/BrowseProducts";

const productStore = productBrowings();
</script>
