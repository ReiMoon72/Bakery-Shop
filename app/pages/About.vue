<template>
  <header class="font-inter p-10 min-h-screen bg-vanilla">
    <div
      class="flex items-center justify-around p-3 md:flex-row flex-col-reverse gap-3"
    >
      <div class="flex flex-col gap-2">
        <b class="font-DMSerifDisplay text-3xl">Our Bakery Story</b>
        <p class="text-[12px]">
          RGP Bakery started in 2021, in Mother's home kitchen, with a simple
          <br />
          wish: to make celebrations a little sweeter. What began as cakes for
          <br />
          family and friends soon grew into orders from our neighbours.
        </p>
        <button
          class="font-semibold bg-honey w-40 p-1.5 rounded-md cursor-pointer"
        >
          <NuxtLink>Shop now</NuxtLink>
        </button>
      </div>
      <div>
        <img class="w-80 rounded-xl" :src="AboutImage" alt="" />
      </div>
    </div>
  </header>

  <main>
    <AboutPeak />
  </main>
</template>

<script setup lang="js">
import AboutImage from "@/assets/image/AboutImage.png";
import AboutPeak from "~/components/AboutPeak.vue";
useHead({
  title: "About",
});
</script>
