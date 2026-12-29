<template>
  <header class="font-DMSerifDisplay p-10">
    <p class="text-3xl">Featured Cakes</p>
    <p class="text-[12px] font-inter">
      This cakes are the top selling cake products
    </p>
  </header>

  <main class="font-inter p-4">
    <div
      class="grid md:grid-cols-3 gap-5 grid-cols-1 place-items-center place-content-center"
    >
      <div
        class="bg-vanilla p-2 w-fit rouned-md flex flex-col gap-1"
        v-for="p in productPlaceholder"
        :key="p.id"
      >
        <img class="w-60 rounded-md" :src="p.product_image" alt="" />
        <b class="text-[14px]">{{ p.product_name }}</b>
        <p class="text-[14px]">{{ p.product_category }}</p>
        <p class="text-[14px]">{{ p.price }}</p>
        <button
          class="w-full font-bold bg-honey p-1.5 cursor-pointer rounded-md"
        >
          Order now
        </button>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import PlaceHolderPhoto from "@/assets/image/Pastry.png";
import BirthdayCakes from "@/assets/image/BirthdayCake.png";
import CupCakes from "@/assets/image/Cupcakes.png";

//This array with object is just a placeholder and will change when the backend and the database are implemented.
const productPlaceholder = ref([
  {
    id: 1,
    product_image: BirthdayCakes,
    product_name: "Ube Cheese Cake",
    product_category: "Pastries",
    price: 19.99,
  },
  {
    id: 2,
    product_image: BirthdayCakes,
    product_name: "Large Wedding Cake",
    product_category: "Pastries",
    price: 50000,
  },
  {
    id: 3,
    product_image: CupCakes,
    product_name: "Pandesal",
    product_category: "Cake",
    price: 5.0,
  },
  {
    id: 4,
    product_image: BirthdayCakes,
    product_name: "Ube Pandesal",
    product_category: "Pastries",
    price: 50000,
  },
  {
    id: 5,
    product_image: BirthdayCakes,
    product_name: "Manga Graham",
    product_category: "Pastries",
    price: 50000,
  },
]);
</script>
