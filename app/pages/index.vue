<script setup lang="js">
import PastryImage from "@/assets/image/Pastry.png";
import BestSellers from "~/components/BestSellers.vue";
import CakeCategories from "~/components/CakeCategories.vue";
import MakeYourOwn from "~/components/MakeYourOwn.vue";

useHead({
  title: "Home"
})
</script>

<template>
  <header class="min-h-screen bg-vanilla p-10">
    <div
      class="flex items-center justify-around py-10 md:flex-row flex-col-reverse"
    >
      <div class="flex flex-col gap-3">
        <p class="text-3xl font-DMSerifDisplay">
          Your everyday bake cakes <br />
          to match your sweetest <br />
          days
        </p>
        <p class="text-[13px] font-inter">Order now to match you day</p>
        <div class="flex gap-2">
          <button
            class="bg-honey p-1.5 cursor-pointer rounded-md font-semibold"
          >
            Shop cakes
          </button>
          <button
            class="bg-honey p-1.5 cursor-pointer rounded-md font-semibold"
          >
            Custom Cakes
          </button>
        </div>
      </div>
      <div>
        <img class="w-120 rounded-xl" :src="PastryImage" alt="Image" />
      </div>
    </div>
  </header>

  <main>
    <CakeCategories />
  </main>

  <main>
    <BestSellers />
  </main>

  <main>
    <MakeYourOwn />
  </main>
</template>

<style scoped></style>
