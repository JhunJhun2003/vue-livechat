import { auth } from "@/firebase/config";
import { ref } from "vue";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
let error = ref("");
let createAccount = async (email, password, displayNamefromuser) => {
    try {
        const res = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        // ✅ Update display name in Firebase profile
        await updateProfile(res.user, {
            displayName: displayNamefromuser,
        });
        return res;
    } catch (err) {
        alert(err.message);
        error.value = "Something went wrong!!!";
    }
}
const useSignup = () => {
    return { error, createAccount }
}

export default useSignup;