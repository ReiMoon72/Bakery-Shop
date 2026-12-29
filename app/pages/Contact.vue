<template>
  <header class="max-h-screen bg-vanilla p-2 font-DMSerifDisplay">
    <div class="flex flex-col p-10">
      <div>
        <p class="text-3xl">Get in touch</p>
      </div>
      <div class="text-[12px] font-inter flex items-center gap-2">
        <p>09123456789</p>
        <p>email@gmail.com</p>
        <p>9:00 AM - 10:30 PM</p>
      </div>
    </div>
  </header>

  <main>
    <ContactFrom />
  </main>
</template>

<script setup lang="js">
import ContactFrom from '~/components/ContactFrom.vue';

useHead({
  title: "Contact",
});
</script>
