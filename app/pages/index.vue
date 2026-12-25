<script setup lang="js">
import PastryImage from "@/assets/image/Pastry.png";
</script>

<template>
  <header class="min-h-screen bg-vanilla p-3">
    <div class="flex items-center justify-around">
      <div class="flex flex-col gap-3">
        <p class="text-3xl font-DMSerifDisplay"
          >Your everyday bake cakes <br />
          to match your sweetest <br />
          days</p
        >
        <p class="text-[13px] font-inter">Order now to match you day</p>
        <div class="flex gap-2">
          <button
            class="bg-honey p-1.5 cursor-pointer rounded-md font-semibold"
          >
            Shop cakes
          </button>
          <button
            class="bg-honey p-1.5 cursor-pointer rounded-md font-semibold"
          >
            Custom Cakes
          </button>
        </div>
      </div>
      <div>
        <img class="w-120 rounded-xl" :src="PastryImage" alt="Image" />
      </div>
    </div>
  </header>
</template>

<style scoped></style>
