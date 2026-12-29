<script setup lang="js">
import WeddingImage from "@/assets/image/weddingImage.png";
import BirthdayCakes from "@/assets/image/BirthdayCake.png";
import CupCakes from "@/assets/image/Cupcakes.png";
import Pastries from "@/assets/image/Pastries.png";

/*
TODO: Tommorrow will do the 2 more section in the Home page.
Which is the Best Sellers and the Making your own cakes.
DONE!
*/
</script>

<template>
  <main class="font-inter p-2">
    <div>
      <!-- Header Page -->
      <div class="font-DMSerifDisplay p-10">
        <p class="text-3xl">Bake Categories</p>
      </div>
      <!-- Main Page -->
      <div
        class="grid md:grid-cols-4 grid-cols-1 gap-3 place-content-center place-items-center p-2 "
      >
        <!--Wedding Cakes-->
        <div class="bg-vanilla w-fit rounded-md p-1">
          <img
            class="rounded-xl w-75 p-2"
            :src="WeddingImage"
            alt="Wedding Image"
          />
          <div class="flex justify-between">
            <b>Wedding Cakes</b>
            <button class="cursor-pointer">View all -></button>
          </div>
        </div>
        <!--Birthday cake-->
        <div class="bg-vanilla w-fit rounded-md p-1">
          <img
            class="rounded-xl w-75 p-2"
            :src="BirthdayCakes"
            alt="Wedding Image"
          />
          <div class="flex justify-between">
            <b>Birthday Cakes</b>
            <button class="cursor-pointer">View all -></button>
          </div>
        </div>
        <!--Cupcakes-->
        <div class="bg-vanilla w-fit rounded-md p-1">
          <img
            class="rounded-xl w-75 p-2"
            :src="CupCakes"
            alt="Wedding Image"
          />
          <div class="flex justify-between">
            <b>Cupcakes</b>
            <button class="cursor-pointer">View all -></button>
          </div>
        </div>
        <!--Pastries-->
        <div class="bg-vanilla rounded-md p-1 w-fit">
          <img
            class="rounded-xl p-2 w-75"
            :src="Pastries"
            alt="Wedding Image"
          />
          <div class="flex justify-between">
            <b>Pastries</b>
            <button class="cursor-pointer">View all -></button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
