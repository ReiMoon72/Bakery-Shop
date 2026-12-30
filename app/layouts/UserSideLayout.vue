<template>
  <div>
    <nav class="font-inter">
      <div class="flex justify-between items-center p-3">
        <div>
          <img class="w-35 cursor-pointer" :src="UserNavbarImage" alt="" />
        </div>
        <!--Navigation links-->
        <div class="flex gap-5">
          <NuxtLink to="/user">Home</NuxtLink>
          <NuxtLink to="/user/cakeshop">Shop cakes</NuxtLink>
          <NuxtLink>Custom cake</NuxtLink>
          <NuxtLink>My orders</NuxtLink>
        </div>
        <div class="p-2">
          <button class="flex items-center gap-2 cursor-pointer">
            [Name] <Icon name="heroicons:arrow-up" size="20" />
          </button>
        </div>
      </div>
    </nav>

    <!--Drop Down-->
    <div
      class="absolute bg-charcoal text-white w-40 top-[80px] right-1 rounded-md"
    >
      <div class="flex flex-col gap-2 justify-baseline items-baseline p-2">
        <button class="cursor-pointer">Setting</button>
        <button class="cursor-pointer">My orders</button>
        <button class="cursor-pointer">My favorites</button>
        <button class="cursor-pointer">Profile</button>
        <div class="w-35 h-[2px] bg-white"></div>
        <button class="cursor-pointer" @click="userLogoutButton">
          Log out
        </button>
      </div>
    </div>

    <slot />

    <footer></footer>
  </div>
</template>

<script setup lang="js">
import UserNavbarImage from "@/assets/image/Navbar.png";
import { userLogoutAccount } from "@/store/UserLogout";
const logoutUser = userLogoutAccount();

const userLogoutButton = async () => {
  try {
    await logoutUser.logout();

    await navigateTo("/auth/SignUp");
  } catch (error) {
    console.log("Error Happened", error);
  }
};
</script>
