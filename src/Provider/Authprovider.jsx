import React, { createContext, useEffect, useState } from 'react';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";
import app from '../Firebase/FIrebase.config';


export const Authcontext = createContext();
const auth = getAuth(app);

const Authprovider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
        });
        return () => unSubscribe();
    }, []);

    const logout = () => signOut(auth);

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password); // ✅ fixed parameter
    };

    const createUserWIthGoogle = () => {
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider); // ✅ added missing import
    };

    const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const authData = {
        user,
        setUser,
        createUser,
        createUserWIthGoogle,
        signIn,
        logout
    };

    return (
        <Authcontext.Provider value={authData}>
            {children}
        </Authcontext.Provider>
    );
};

export default Authprovider;
