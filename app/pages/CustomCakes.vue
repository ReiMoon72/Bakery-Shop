<template>
  <header class="font-inter p-2">
    <div class="flex justify-around items-center p-10">
      <div class="flex flex-col gap-2">
        <b class="text-3xl font-DMSerifDisplay"
          >Design any thing. <br />
          We will make it Happened</b
        >
        <p class="text-[12px]">
          Tell us what’s in your mind, <br />
          we will make it
        </p>
      </div>
      <div>
        <img class="w-80 rounded-xl" :src="ImagePlaceHolder" alt="" />
      </div>
    </div>
  </header>

  <main>
    <CustomCakesImage />
  </main>
</template>

<script setup lang="js">
import ImagePlaceHolder from "@/assets/image/Finishing.png";
import CustomCakesImage from "~/components/CustomCakesImage.vue";
useHead({
  title: "Custom Cakes",
});
</script>
