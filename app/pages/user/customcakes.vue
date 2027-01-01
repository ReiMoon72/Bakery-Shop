<template>
  <header class="font-DMSerifDisplay max-h-screen bg-vanilla">
    <div class="p-5 flex flex-col justify-center items-center">
      <p class="text-3xl">Custom Cakes</p>
      <p class="font-inter text-[12px]">
        Have your own idea? Let's make it a sweet reality
      </p>
    </div>
  </header>

  <main>
    <BestDesignCustomCake />
  </main>

  <main class="max-h-screen bg-vanilla">
    <AllCustomCakes />
  </main>

  <main>
    <CustomerFeedbacks />
  </main>

  <main>
    <CustomCakesInvitation />
  </main>
</template>

<script setup lang="js">
definePageMeta({
  layout: "user-side-layout",
});

useHead({
  title: "Custom Cakes",
});
</script>
