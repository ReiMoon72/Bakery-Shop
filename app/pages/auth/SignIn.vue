<template>
  <main
    class="font-inter bg-vanilla w-fit rounded-md p-2 m-auto max-h-screen rounded-xl"
  >
    <div class="flex justify-center">
      <div>
        <img class="rounded-xl w-95" :src="ImagePlace" alt="" />
      </div>
      <form @submit.prevent="signupForm">
        <div class="flex flex-col gap-[26px] p-5">
          <!--Header-->
          <div class="flex flex-col gap-2">
            <p class="font-DMSerifDisplay text-4xl">Create account</p>
            <p class="text-[12px]">Order and track your cakes easily.</p>
          </div>
          <!--Form Area-->
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Full name</label>
            <input type="text" class="border p-1.5 rounded-md" />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Email</label>
            <input type="Email" class="border p-1.5 rounded-md" />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Password</label>
            <input type="text" class="border p-1.5 rounded-md" />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Confirm Pasword</label>
            <input type="text" class="border p-1.5 rounded-md" />
          </div>
          <div>
            <input
              class="cursor-pointer"
              v-model="aggreementCheckbox"
              type="checkbox"
            />
            I agree to the Terms and Privacy Policy
          </div>
          <div>
            <button
              class="duration-300 ease-in-out"
              type="submit"
              :class="
                aggreementCheckbox
                  ? 'bg-honey p-2 cursor-pointer rounded-md font-semibold w-full'
                  : 'bg-charcoal p-2 cursor-not-allowed rounded-md font-semibold w-full text-white'
              "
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
definePageMeta({
  layout: "auth-layout",
});
useHead({
  title: "Sign Up",
});

const aggreementCheckbox = ref(false);
</script>
