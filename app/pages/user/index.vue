<template>
  <header class="font-inter p-2 max-h-screen bg-vanilla">
    <div class="p-7 flex flex-col gap-2">
      <p class="font-DMSerifDisplay text-4xl">Welcome back, [Name]</p>
      <p class="text-[12px]">What are we celebrating next?</p>
    </div>
    <main>
      <ContainerCards />
    </main>
  </header>

  <main>
    <UserFeaturedCakes />
  </main>
</template>

<script setup lang="js">
useHead({
  title: "Home",
});

definePageMeta({
  layout: "user-side-layout",
});
</script>
