<template>
  <header class="font-DMSerifDisplay p-5 text-center text-3xl">
    <p>Our 3 best design</p>
  </header>

  <main class="font-inter p-2 pb-5">
    <div class="flex justify-around items-center md:flex-row flex-col gap-2">
      <div class="flex flex-col gap-1" v-for="p in bestCustomCakes" :key="p.id">
        <img class="w-60 rounded-md" :src="p.image" :alt="p.text" />
        <p class="text-[14px] font-semibold text-center">{{ p.text }}</p>
        <button class="bg-honey p-2 rounded-md w-full font-semibold">
          View Design
        </button>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import ImagePlaceHolder from "@/assets/image/BirthdayCake.png";

const bestCustomCakes = ref([
  { image_id: 1, image: ImagePlaceHolder, text: "Custom Cake" },
  { image_id: 2, image: ImagePlaceHolder, text: "Custom Cake 2" },
  { image_id: 3, image: ImagePlaceHolder, text: "Custom Cake 3" },
]);
</script>
