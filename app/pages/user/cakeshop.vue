<template>
  <header class="font-DMSerifDisplay p-2 max-h-screen bg-vanilla">
    <div class="p-5 text-center">
      <p class="text-4xl">Cake Shops</p>
      <p class="font-inter text-[12px]">Choose a category for your occasion.</p>
    </div>

    <main class="font-inter">
      <ContainerImages />
    </main>
  </header>

  <main>
    <WeddingCakes />
  </main>

  <main>
    <BirtdayCakes />
  </main>

  <main>
    <Pastries />
  </main>
</template>

<script setup lang="js">
definePageMeta({
  layout: "user-side-layout",
});

useHead({
    title: "Cake Shop"
})
</script>
