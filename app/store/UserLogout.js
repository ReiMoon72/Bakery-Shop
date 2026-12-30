import { UserLogin } from "@/store/UserloginPinia.js";

export const userLogoutAccount = defineStore("logout", () => {
  const loading = ref(false);

  async function logout() {
    const userLogin = UserLogin();

    loading.value = true;

    try {
      const userLogoutAccounting = await $fetch("/api/auth/userLogout", {
        method: "POST",
      });

      //This will remove the user Cookies
      userLogin.userRole = null;

      return userLogoutAccounting;
    } catch (error) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  }
  return {
    loading,
    logout,
  };
});
