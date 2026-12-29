<template>
  <main class="font-inter bg-vanilla min-h-screen p-2">
    <div>
      <div>
        <header class="font-DMSerifDisplay p-10">
          <p class="text-3xl">Best Sellers</p>
        </header>
      </div>
      <div class="flex justify-between items-center p-5 md:flex-row flex-col gap-2">
        <div
          class="bg-white p-2 w-fit rounded-md flex flex-col gap-1"
          v-for="p in productPlaceholder"
          :key="p.id"
        >
          <img class="w-70 rounded-md" :src="p.product_image" alt="" />
          <b>{{ p.product_name }}</b>
          <p>₱ {{ p.price }}</p>
          <button
            class="font-semibold p-1.5 w-full bg-honey rounded-md cursor-pointer"
          >
            View Product
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import PlaceHolderPhoto from "@/assets/image/Pastry.png";
import BirthdayCakes from "@/assets/image/BirthdayCake.png";
import CupCakes from "@/assets/image/Cupcakes.png";

/*
TODO: Put a 3 Array with object as the placeholder in the product best seller. 
Need to be finish today.
*/

//This array with object is just a placeholder and will change when the backend and the database are implemented.

const productPlaceholder = ref([
  {
    id: 1,
    product_image: PlaceHolderPhoto,
    product_name: "Ube Cheese Cake",
    price: 19.99,
  },
  {
    id: 2,
    product_image: BirthdayCakes,
    product_name: "Large Wedding Cake",
    price: 50000,
  },
  { id: 3, product_image: CupCakes, product_name: "Pandesal", price: 5.0 },
]);
</script>
