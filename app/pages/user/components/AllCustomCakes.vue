<template>
  <header class="font-DMSerifDisplay p-5 text-center text-3xl">
    <p>All our custom cakes</p>
  </header>

  <main class="font-inter p-2">
    <div class="grid grid-cols-3">
      <div class="flex flex-col gap-2 items-center" v-for="t in allCustomCakes">
        <img class="w-50 rounded-md" :src="t.image" :alt="t.text" />
        <b>{{ t.text }}</b>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import PlaceHolderImge from "@/assets/image/Decord.png";

const allCustomCakes = ref([
  { id: 1, image: PlaceHolderImge, text: "Title cake" },
  { id: 2, image: PlaceHolderImge, text: "Title cake 2" },
  { id: 3, image: PlaceHolderImge, text: "Title cake 3" },
  { id: 4, image: PlaceHolderImge, text: "Title cake 4" },
  { id: 5, image: PlaceHolderImge, text: "Title cake 5" },
  { id: 6, image: PlaceHolderImge, text: "Title cake 6" },
]);
</script>
