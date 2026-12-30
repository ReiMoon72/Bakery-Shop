<template>
  <main class="font-inter p-2 text-left">
    <div class="flex justify-around items-center">
      <div
        class="bg-white p-2 rounded-md text-center"
        v-for="c in imagesHolder"
        :key="c.id"
      >
        <img
          class="w-55 object-cover rounded-md"
          :src="c.image"
          :alt="c.text_category"
        />
        <p class="font-DMSerifDisplay text-2xl">{{ c.text_category }}</p>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import WeddingImageCake from "@/assets/image/weddingImage.png";
import BirthdayCakeImage from "@/assets/image/BirthdayCake.png";
import PastriesProducts from "@/assets/image/Bakery.png";

//This are the final image outputs and will not be change. (Or will be change depending on me - Rei)
const imagesHolder = ref([
  { id: 1, image: WeddingImageCake, text_category: "Wedding" },
  { id: 2, image: BirthdayCakeImage, text_category: "Birthday" },
  { id: 3, image: PastriesProducts, text_category: "Pastries" },
]);
</script>
