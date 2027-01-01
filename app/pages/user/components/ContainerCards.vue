<template>
  <main class="font-inter p-2">
    <div class="flex justify-between items-center md:flex-row flex-col gap-2">
      <!--Custom cakes-->
      <div class="bg-white p-4 rounded-md w-fit flex flex-col gap-1">
        <b class="text-[18px]">Design your cake</b>
        <p class="text-[12px]">Choose in many toppings, deisgn, and flavor.</p>
        <div>
          <button class="underline underline-offset-4 cursor-pointer">
            Browse
          </button>
        </div>
      </div>
      <!---My orders-->
      <div class="bg-white p-4 rounded-md w-72 flex flex-col gap-1">
        <b class="text-[18px]">My orders</b>
        <p class="text-[12px]">Track and view your orders.</p>
        <div>
          <button class="underline underline-offset-4 cursor-pointer">
            View
          </button>
        </div>
      </div>
      <!--My favorites-->
      <div class="bg-white p-4 rounded-md w-72 flex flex-col gap-1">
        <b class="text-[18px]">My favorites</b>
        <p class="text-[12px]">Cakes you saved for next occasion.</p>
        <div>
          <button class="underline underline-offset-4 cursor-pointer">
            View
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="js"></script>
