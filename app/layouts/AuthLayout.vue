<template>
  <nav class="font-inter">
    <div class="p-2 flex items-center justify-center">
      <div class="bg-vanilla p-2 w-100 rounded-md">
        <div class="flex justify-around">
          <NuxtLink
            class="cursor-pointer p-1.5 w-30 text-center rounded-md duration-500 ease-in-out hover:bg-white duration-150 ease-in"
            to="/"
            ><- Back Home</NuxtLink
          >
          <NuxtLink
            class="cursor-pointer p-1.5 w-30 text-center rounded-md duration-500 ease-in-out"
            active-class="bg-white"
            to="/auth/SignIn"
            >Sign In</NuxtLink
          >
          <NuxtLink
            class="cursor-pointer p-1.5 w-30 text-center rounded-md duration-500 ease-in-out"
            active-class="bg-white"
            to="/auth/SignUp"
            >Sign Up</NuxtLink
          >
        </div>
      </div>
    </div>

    <slot />
  </nav>
</template>

<script setup lang="js"></script>
