<template>
  <main class="font-inter p-2">
    <div class="flex flex-col gap-5">
      <!--Header-->
      <div class="p-6">
        <p class="font-DMSerifDisplay text-3xl">Pastriess</p>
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
import PastriesProducts from "@/assets/image/Bakery.png";

const weddingCakePlaceholder = ref([
  {
    id: 1,
    image: PastriesProducts,
    price: 9.99,
    category: "Pastries",
    name: "Pastries",
  },
  {
    id: 2,
    image: PastriesProducts,
    price: 9.99,
    category: "Pastries",
    name: "Pastries",
  },
  {
    id: 3,
    image: PastriesProducts,
    price: 9.99,
    category: "Pastries",
    name: "Pastries",
  },
  {
    id: 4,
    image: PastriesProducts,
    price: 9.99,
    category: "Pastries",
    name: "Pastries",
  },
]);
</script>
