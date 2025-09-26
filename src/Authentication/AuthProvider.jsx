import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase.init';


const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const provider = new GoogleAuthProvider();

    const signInGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, provider)

    }

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password);

    }

    const signIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password);

    }

    const forgotPass = (email) => {
        return sendPasswordResetEmail(auth, email)

    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setLoading(false)

            setUser(currentUser);


        })
        return () => {
            unsubscribe();
        }
    }, []);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                const res = await fetch(`https://emplyee-management-server.vercel.app/users/${currentUser.email}`);
                const data = await res.json();
                if (data.success) setUser(data.user);
            } else {
                setUser(null);
            }
        });

        return () => unsubscribe();
    }, []);


    const signOutUser = () => {
        return signOut(auth);

    }

    const userInfo = {
        user,
        createUser,
        signIn,
        signOutUser,
        loading,
        signInGoogle,
        forgotPass
    }
    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;