import { db } from "@/firebase/config";
import { addDoc, collection } from "firebase/firestore";
import { ref } from "vue";

let useCollection = (collectiontoadd) => {
    let error = ref(null);

    let addDocument = async (doc) => {
        try {
            await addDoc(collection(db, collectiontoadd), doc);
        }
        catch (err) {
            console.log(err.message);
            error.value = err.message;
        }
    }
    return { error, addDocument }
}

export default useCollection;