<template>
  <nav v-if="user">
    <div>
      <p>Hi {{ user.displayName }}</p>
      <p class="email">Logged in as {{ user.email }}</p>
    </div>
    <button @click="logout">Logout</button>
  </nav>
</template>

<script>
import { auth } from "@/firebase/config";

import { ref } from "vue";
import { signOut } from "firebase/auth";
import getUser from "@/composables/getUser";
export default {
  setup() {
    let error = ref(null);
    let { user } = getUser();
    let logout = async () => {
      try {
        await signOut(auth);
        console.log("logout success");
      } catch (err) {
        error.value = err.message;
        console.log(error.value);
      }
    };

    return { logout, user };
  },
};
</script>

<style>
</style>