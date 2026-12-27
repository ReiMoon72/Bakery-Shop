<script setup lang="js">
import NavbarLogo from "@/assets/image/Navbar.png";
</script>

<template>
  <nav class="font-inter">
    <div
      class="font-inter flex items-center md:flex-row flex-col justify-between p-3 shadow-2xs"
    >
      <div>
        <img class="cursor-pointer w-30" :src="NavbarLogo" alt="Navbar Logo" />
      </div>
      <div class="flex md:gap-7 gap-2 md:flex-row flex-col">
        <NuxtLink class="cursor-pointer relative group" to="/"
          >Home
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-charcoal transition-all duration-300 ease-in-out group-hover:w-full"
          ></span
        ></NuxtLink>
        <NuxtLink class="cursor-pointer relative group" to="/about"
          >About
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-charcoal transition-all duration-300 ease-in-out group-hover:w-full"
          ></span
        ></NuxtLink>
        <NuxtLink class="cursor-pointer relative group" to="/CustomCakes"
          >Custom cakes
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-charcoal transition-all duration-300 ease-in-out group-hover:w-full"
          ></span>
        </NuxtLink>
        <NuxtLink class="cursor-pointer relative group" to="/ShopCakes"
          >Shop cakes
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-charcoal transition-all duration-300 ease-in-out group-hover:w-full"
          ></span>
        </NuxtLink>
        <NuxtLink class="cursor-pointer relative group" to="/Contact"
          >Contact
          <span
            class="absolute bottom-0 left-0 h-[2px] w-0 bg-charcoal transition-all duration-300 ease-in-out group-hover:w-full"
          ></span>
        </NuxtLink>
      </div>
      <div class="flex gap-2">
        <NuxtLink
          class="bg-honey p-1.5 w-28 rounded-md cursor-pointer font-semibold hover:bg-yellow-400 duration-300 text-center"
          to="/auth/SignIn"
          >Sign In</NuxtLink
        >
        <NuxtLink
          class="bg-honey p-1.5 w-28 rounded-md cursor-pointer font-semibold hover:bg-yellow-400 duration-300 text-center"
          to="/auth/SignUp"
          >Sign Up</NuxtLink
        >
      </div>
    </div>

    <div>
      <slot />
    </div>

    <footer></footer>
  </nav>
</template>
