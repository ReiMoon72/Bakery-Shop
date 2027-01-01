<template>
  <main
    class="font-inter bg-vanilla w-fit rounded-md p-2 m-auto max-h-screen rounded-xl"
  >
    <div class="flex justify-center md:flex-row flex-col">
      <div>
        <img class="rounded-xl w-95 hidden md:flex" :src="ImagePlace" alt="" />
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
            <input
              v-model="userFullName"
              type="text"
              class="border p-1.5 rounded-md"
            />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Email</label>
            <input
              v-model="userEmail"
              type="Email"
              class="border p-1.5 rounded-md"
            />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Password</label>
            <input
              v-model="userPassword"
              type="password"
              class="border p-1.5 rounded-md"
            />
          </div>
          <div class="flex flex-col gap-1 w-full">
            <label class="font-semibold">Confirm Pasword</label>
            <input
              v-model="confirmPassword"
              type="text"
              class="border p-1.5 rounded-md"
            />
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
              :disabled="userPinia.loader"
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
import { userSignUp } from "@/store/signUpUser";

definePageMeta({
  layout: "auth-layout",
});
useHead({
  title: "Sign In",
});

const aggreementCheckbox = ref(false);
const userPinia = userSignUp();
const userFullName = ref("");
const userEmail = ref("");
const userPassword = ref("");
const confirmPassword = ref("");

const signupForm = async () => {
  if (userPassword.value !== confirmPassword.value) {
    alert("Password Mismatch");
    return;
  }

  if (!aggreementCheckbox) {
    alert("Please accept the Terms and Privacy Policy");
    return;
  }

  if (userPassword.value.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }

  try {
    const dataResponse = await userPinia.signUpUserData({
      userFullName: userFullName.value,
      userEmail: userEmail.value,
      userPassword: userPassword.value,
    });

    navigateTo("/");
  } catch (error) {
    console.log("Error, Sign Up Failed");
  }
};
</script>
