<template>
  <header class="font-DMSerifDisplay p-10">
    <div>
      <b class="text-3xl">Peak In Our Kitchen</b>
    </div>
  </header>

  <main class="font-inter">
    <div class="flex justify-between items-center p-5">
      <div class="bg-charcoal w-fit p-2 rounded-xl">
        <img class="w-70 rounded-xl" :src="Baking" alt="" />
      </div>
      <div class="bg-charcoal w-fit p-2 rounded-xl">
        <img class="w-70 rounded-xl" :src="Decords" alt="" />
      </div>
      <div class="bg-charcoal w-fit p-2 rounded-xl">
        <img class="w-70 rounded-xl" :src="Finish" alt="" />
      </div>
    </div>
  </main>
</template>

<script setup lang="js">
import Baking from "@/assets/image/Baking.png";
import Decords from "@/assets/image/Decord.png";
import Finish from "@/assets/image/Finishing.png";
</script>
