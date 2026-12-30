<template>
  <main class="font-inter p-2 max-h-screen bg-vanilla">
    <div class="flex flex-col gap-5">
      <!--Header-->
      <div class="p-6">
        <p class="font-DMSerifDisplay text-3xl">Birtday Cakes</p>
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
import BirthdayCakeImage from "@/assets/image/BirthdayCake.png";

//The price placeholder is on dollar base price. Will change it once the production moving and the databas table is created.
const weddingCakePlaceholder = ref([
  {
    id: 1,
    image: BirthdayCakeImage,
    price: 10.99,
    category: "Birtday Cake",
    name: "Birtday Cake",
  },
  {
    id: 2,
    image: BirthdayCakeImage,
    price: 10.99,
    category: "Birtday Cake",
    name: "Birtday Cake",
  },
  {
    id: 3,
    image: BirthdayCakeImage,
    price: 10.99,
    category: "Birtday Cake",
    name: "Birtday Cake",
  },
  {
    id: 4,
    image: BirthdayCakeImage,
    price: 10.99,
    category: "Birtday Cake",
    name: "Birtday Cake",
  },
]);
</script>
