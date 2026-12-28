<template>
  <main
    class="font-inter bg-vanilla w-fit rounded-md p-2 m-auto max-h-screen rounded-xl"
  >
    <div class="flex justify-center">
      <div>
        <img class="rounded-xl w-95" :src="ImagePlace" alt="" />
      </div>
      <form class="w-120" @submit.prevent="signupForm">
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
              class="border p-2 w-full rounded-md"
              placeholder="youremail@gmail.com"
            />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Password</label>
            <input
              type="text"
              class="border p-2 w-full rounded-md"
              placeholder="Enter your password"
            />
          </div>
          <div class="mr-auto">
            <button class="cursor-pointer underline-offset-3 underline">
              Forgot Password?
            </button>
          </div>
          <div class="w-full">
            <button
              class="duration-300 ease-in-out bg-honey w-full p-2 rounded-md font-semibold cursor-pointer"
              type="submit"
            >
              Create account
            </button>
          </div>
        </div>
      </form>
    </div>
  </main>
</template>

<script setup lang="js">
import ImagePlace from "@/assets/image/AuthImage.png";
import ImageHeader from "@/assets/image/SignUpImage.png";
definePageMeta({
  layout: "auth-layout",
});
useHead({
  title: "Sign Up",
});
</script>
