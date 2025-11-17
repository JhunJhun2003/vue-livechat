<template>
  <h2>Login</h2>
  <form @submit.prevent="login">
    <input type="email" placeholder="email" v-model="email" />
    <input type="password" placeholder="password" v-model="password" />
    <div v-if="error" class="error">{{ error }}</div>
    <button>Login</button>
  </form>
</template>

<script>
import { auth } from "@/firebase/config";
import { ref } from "vue";
import { signInWithEmailAndPassword } from "firebase/auth";
import useLogin from "@/composables/useLogin";

export default {
  setup(props,context) {
    let email = ref("");
    let password = ref("");
   let {error , SignIn} = useLogin();
    let login = async () => {
       let res = await SignIn(email.value , password.value);
       if(res){
        context.emit("enterChatroom")
       }
    };

    return { email, password, login , error};
  },
};
</script>

<style>
</style>