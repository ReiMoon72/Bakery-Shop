<template>
  <header class="font-DMSerifDisplay p-10">
    <b class="text-3xl">Showcase Custom Cakes</b>
  </header>

  <main class="font-inter p-3">
    <div class="grid md:grid-cols-3 gap-3 place-items-center grid-cols-1 p-4">
      <div v-for="image in imagePlaceholders" :key="image.id">
        <img class="w-70 rounded-xl" :src="image.image" alt="" />
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import WeddingImage from "@/assets/image/weddingImage.png";
import BirthdayCakes from "@/assets/image/BirthdayCake.png";
import CupCakes from "@/assets/image/Cupcakes.png";
import Baking from "@/assets/image/Baking.png";
import Decords from "@/assets/image/Decord.png";
import Finish from "@/assets/image/Finishing.png";

//This image is a placeholder ONLY. It will change once the production is on going.
const imagePlaceholders = ref([
  { id: 1, image: WeddingImage },
  { id: 2, image: BirthdayCakes },
  { id: 3, image: CupCakes },
  { id: 4, image: Baking },
  { id: 5, image: Decords },
  { id: 6, image: Finish },
]);

</script>
