<template>
  <form @submit.prevent="contactSubmitted">
    <div class="flex flex-col gap-1">
      <!--Name-->
      <div class="grid md:grid-cols-2 grid-cols-1 p-5">
        <div class="flex flex-col p-2">
          <label>Name</label>
          <input type="text" class="border p-2 w-full rounded-md" />
        </div>
        <!--Email-->
        <div class="flex flex-col p-2">
          <label>Name</label>
          <input type="text" class="border p-2 w-full rounded-md" />
        </div>
        <!--Subject-->
        <div class="flex flex-col p-2">
          <label>Name</label>
          <input type="text" class="border p-2 md:w-328 rounded-md" />
        </div>
      </div>
      <div class="px-6">
        <button
          class="bg-honey font-semibold p-2 w-40 rounded-md cursor-pointer"
          type="submit"
        >
          Send Message
        </button>
      </div>
    </div>
  </form>
</template>

<script setup lang="js">
const contactSubmitted = () => {
  console.log("Button Click");
};
</script>
