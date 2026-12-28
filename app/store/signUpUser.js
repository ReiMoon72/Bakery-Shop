export const userSignUp = defineStore("auth", () => {
  const user = ref(null);
  const loader = ref(false);

  async function signUpUserData(fData) {
    loader.value = true;

    try {
      const userResponse = await $fetch("/api/auth/userSigUp", {
        method: "POST",
        body: fData,
      });

      user.value = userResponse.user;

      return userResponse;
    } finally {
      loader.value = false;
    }
  }

  return {
    user,
    loader,
    signUpUserData,
  };
});
