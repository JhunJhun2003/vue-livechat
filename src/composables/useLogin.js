import { auth } from "@/firebase/config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { ref } from "vue";

let error = ref(null);
let SignIn = async(email , password )=>{
    try {
        const res = await signInWithEmailAndPassword(auth, email, password);
        console.log("User logged in:", res.user);
        return res;
    } catch (err) {
        // console.log(err.message);
        error.value = err.message;
    }
}

let useLogin = ()=>{
    return {error , SignIn}
}

export default useLogin;