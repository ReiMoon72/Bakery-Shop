<template>
  <main class="font-inter bg-vanilla min-h-screen p-2">
    <div>
      <div>
        <header class="font-DMSerifDisplay p-10">
          <p class="text-3xl">Best Sellers</p>
        </header>
      </div>
      <div>
        <div class="bg-white p-2 w-fit rounded-md flex flex-col gap-1">
          <img class="w-70 rounded-md" :src="PlaceHolderPhoto" alt="" />
          <b>Product Name</b>
          <p>₱ Price</p>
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

/*
TODO: Put a 3 Array with object as the placeholder in the product best seller. 
Need to be finish today.
*/
</script>
