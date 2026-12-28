export const UserLogin = defineStore("login", () => {
  const userRole = ref(null);
  const isLoading = ref(false);

  async function loginUserData(fData) {
    isLoading.value = true;

    try {
      const responseLogin = await $fetch("/api/auth/userLogin", {
        method: "POST",
        body: fData,
      });

      userRole.value = responseLogin.userRole;

      return responseLogin;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    userRole,
    isLoading,
    loginUserData,
  };
});
