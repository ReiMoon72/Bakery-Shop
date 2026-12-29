<template>
  <header class="max-h-screen bg-vanilla font-inter p-3">
    <div class="flex flex-col gap-2 p-5">
      <div>
        <b class="text-3xl">Shop Any Cakes!!</b>
      </div>
      <!--Buttons-->
      <div class="flex gap-3">
        <button
          class="bg-honey cursor-pointer p-1.5 w-20 rounded-md"
          @click="productStore.productFilters('All')"
        >
          All
        </button>
        <button
          class="bg-honey cursor-pointer p-1.5 w-30 rounded-md"
          @click="productStore.productFilters('Birthday')"
        >
          Birthday
        </button>
        <button
          class="bg-honey cursor-pointer p-1.5 w-35 rounded-md"
          @click="productStore.productFilters('Wedding')"
        >
          Wedding
        </button>
        <button
          class="bg-honey cursor-pointer p-1.5 w-30 rounded-md"
          @click="productStore.productFilters('Pastries')"
        >
          Pastries
        </button>
      </div>
    </div>
  </header>

  <main>
    <CakesComponents />
  </main>
</template>

<script setup lang="js">
import CakesComponents from "~/components/CakesComponents.vue";
import { productBrowings } from "~/store/BrowseProducts";

const productStore = productBrowings();
useHead({
  title: "Shop Cakes",
});
</script>
