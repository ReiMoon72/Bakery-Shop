export const UserLogin = defineStore("login", () => {
  const userRole = ref(null);
  const isLoading = ref(false);

  async function fetchCurrentUser() {
    try {
      const usernameResponse = await $fetch("/api/auth/userNameFetch");

      userRole.value = usernameResponse.user;

      return usernameResponse.user;
    } catch (error) {
      console.error("FETCH USER ERROR:", error);

      userRole.value = null;
      return null;
    }
  }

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
    fetchCurrentUser,
    userRole,
    isLoading,
    loginUserData,
  };
});
