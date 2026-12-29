<template>
  <main class="p-2">
    <div class="flex items-center justify-around md:flex-row flex-col gap-2">
      <div class="flex flex-col gap-2">
        <b class="text-4xl font-DMSerifDisplay">Make it unique</b>
        <p class="font-inter text-[12px]">
          Choose from many toppings, flavors, and messages
        </p>
        <button
          class="font-semibold p-1.5 cursor-pointer bg-honey text-charcoal w-45 rounded-md"
        >
          Design Your Own
        </button>
      </div>
      <div class="md:p-10 p-2">
        <img class="w-80 rounded-xl h-80" :src="BakeryImage" alt="" />
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import BakeryImage from "@/assets/image/Bakery.png";
</script>
