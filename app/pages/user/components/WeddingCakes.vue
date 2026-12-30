<template>
  <main class="font-inter p-2">
    <div class="flex flex-col gap-5">
      <!--Header-->
      <div class="p-6">
        <p class="font-DMSerifDisplay text-3xl">Wedding Cakes</p>
        <p class="text-[12px]">Sweet and cheerful in special day.</p>
      </div>
      <!--Button-->
      <div class="ml-auto px-10">
        <button class="underline underline-offset-4">View All</button>
      </div>
      <!--Products-->
      <div class="flex justify-around items-center">
        <div
          class="flex flex-col gap-1"
          v-for="wed in weddingCakePlaceholder"
          :key="wed.id"
        >
          <img class="w-60 rounded-md" :src="wed.image" alt="" />
          <b class="text-[17px]">{{ wed.name }}</b>
          <p class="text-[12px]">{{ wed.price }}</p>
          <p class="text-[12px]">{{ wed.category }}</p>
          <button
            class="bg-honey p-2 w-full rounded-md cursor-pointer font-semibold"
          >
            Order now
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import WeddingImageCake from "@/assets/image/weddingImage.png";

const weddingCakePlaceholder = ref([
  {
    id: 1,
    image: WeddingImageCake,
    price: 12.99,
    category: "Wedding Cake",
    name: "Wedding Cake",
  },
  {
    id: 2,
    image: WeddingImageCake,
    price: 12.99,
    category: "Wedding Cake",
    name: "Wedding Cake",
  },
  {
    id: 3,
    image: WeddingImageCake,
    price: 12.99,
    category: "Wedding Cake",
    name: "Wedding Cake",
  },
  {
    id: 4,
    image: WeddingImageCake,
    price: 12.99,
    category: "Wedding Cake",
    name: "Wedding Cake",
  },
]);
</script>
