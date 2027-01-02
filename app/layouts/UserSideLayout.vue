<template>
  <div>
    <nav class="font-inter">
      <div class="flex justify-between items-center p-3 md:flex-row flex-col">
        <div>
          <img class="w-35 cursor-pointer" :src="UserNavbarImage" alt="" />
        </div>
        <!--Navigation links-->
        <div class="flex gap-5 md:flex-row flex-col">
          <NuxtLink to="/user">Home</NuxtLink>
          <NuxtLink to="/user/cakeshop">Shop cakes</NuxtLink>
          <NuxtLink to="/user/customcakes">Custom cake</NuxtLink>
          <NuxtLink to="/user/myorders">My orders</NuxtLink>
        </div>
        <div class="p-2">
          <button
            class="flex items-center gap-2 cursor-pointer"
            @click="openDropDownButton"
          >
            {{ userLoginName.userRole?.userFullname ?? "Loading..." }}
            <Icon
              class="duration-200 transition-transform"
              :class="dropDownMenu ? 'rotate-180' : ''"
              name="heroicons:arrow-up"
              size="20"
            />
          </button>
        </div>
      </div>
    </nav>

    <!--Drop Down-->
    <div
      class="absolute bg-charcoal text-white w-40 md:top-[80px] top-[300px] right-1 md:right-1 rounded-md"
      v-show="dropDownMenu"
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
import { UserLogin } from "@/store/UserloginPinia";

const userLoginName = UserLogin();
const logoutUser = userLogoutAccount();
const dropDownMenu = ref(false);

const openDropDownButton = () => {
  dropDownMenu.value = !dropDownMenu.value;
};
const userLogoutButton = async () => {
  try {
    await logoutUser.logout();

    await navigateTo("/auth/SignUp");
  } catch (error) {
    console.log("Error Happened", error);
  }
};

onMounted(async () => {
  await userLoginName.fetchCurrentUser();
});
</script>
