<template>
  <main
    class="font-inter bg-vanilla md:w-fit p-2 m-auto max-h-screen rounded-xl"
  >
    <div class="flex justify-center md:flex-row flex-col">
      <div>
        <img class="rounded-xl w-95 hidden md:flex" :src="ImagePlace" alt="" />
      </div>
      <form class="md:w-120 w-fit" @submit.prevent="loginFormButton">
        <div class="flex flex-col gap-[26px] p-5 items-center">
          <!--Header-->
          <div class="flex flex-col gap-2">
            <img class="w-40 m-auto" :src="ImageHeader" alt="" />
            <p class="font-DMSerifDisplay text-4xl">Welcome Back</p>
            <p class="text-[12px] text-center">
              Sign in to order your next cake..
            </p>
          </div>
          <!--Form Area-->
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Email</label>
            <input
              type="Email"
              v-model="userEmail"
              class="border p-2 md:w-full w-78 rounded-md"
              placeholder="youremail@gmail.com"
            />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Password</label>
            <input
              type="password"
              class="border p-2 md:w-full w-78 rounded-md"
              v-model="userPassword"
              placeholder="Enter your password"
            />
          </div>
          <!--Error Message-->
          <div class="mr-auto text-red-700" v-if="errorMessage">
            <p>{{}}</p>
          </div>
          <div class="mr-auto">
            <button class="cursor-pointer underline-offset-3 underline">
              Forgot Password?
            </button>
          </div>
          <div class="w-full">
            <button
              class="duration-300 ease-in-out bg-honey md:w-full w-78 p-2 rounded-md font-semibold cursor-pointer"
              type="submit"
            >
              {{ userLoggingIn.isLoading ? "Logging In..." : "Log In" }}
            </button>
          </div>
        </div>
      </form>
    </div>
  </main>
</template>

<script setup lang="js">
/*
User / Admin side logging in and auth are now 100% working, just need to review how the code in the backend work because
i didn't read that properly and need to take some lesson how to fetch the datas in the database from database -> backend -> front-end.

Again Will review the code for the backend tommorow.
-Review Now okey
*/
import ImagePlace from "@/assets/image/AuthImage.png";
import ImageHeader from "@/assets/image/SignUpImage.png";
import { UserLogin } from "@/store/UserloginPinia";
definePageMeta({
  layout: "auth-layout",
});
useHead({
  title: "Sign Up",
});

const userLoggingIn = UserLogin();
const userEmail = ref("");
const userPassword = ref("");
const errorMessage = ref("");

const loginFormButton = async () => {
  errorMessage.value = "";
  try {
    await userLoggingIn.loginUserData({
      userEmail: userEmail.value,
      userPassword: userPassword.value,
    });

    const userRoles = userLoggingIn.userRole.role;

    if (userRoles === "user") {
      await navigateTo("/user");
    } else if (userRoles === "admini") {
      await navigateTo("/admin/index");
    } else {
      errorMessage.value = "Invalid Credencial Role.";
    }
  } catch (error) {
    errorMessage.value =
      error.data?.statusMessage || "Login failed. Please try again.";
  }
};
</script>
