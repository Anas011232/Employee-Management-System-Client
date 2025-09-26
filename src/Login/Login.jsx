
import React, { useRef, useState, useContext } from 'react';

import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Authentication/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase.init';

const Login = () => {
    const { signIn, signInGoogle } = useContext(AuthContext);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const emailRef = useRef();

    const handleSignIn = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        setError('');

        try {
            const result = await signIn(email, password); // Firebase login
            const res = await fetch(`https://emplyee-management-server.vercel.app/users/${email}`);
            const data = await res.json();

            if (!data.success) {
                setError("User not found");
                await signOut(auth); // logout Firebase
                return;
            }

            if (data?.user?.fired) {
                setError("Your account has been fired. Contact Admin.");
                await signOut(auth);
                return;
            }

            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };


    const handleGoogleLogin = async () => {
        setError('');

        try {
            const result = await signInGoogle();
            const email = result.user.email;

            const res = await fetch(`https://emplyee-management-server.vercel.app/users/${email}`);
            const data = await res.json();

            if (!data.success) {
                setError("User not found");
                await signOut(auth);
                return;
            }

            if (data.user.fired) {
                setError("Your account has been fired. Contact Admin.");
                await signOut(auth);
                return;
            }

            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-50">

            <main className="flex-grow flex justify-center items-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="card w-full max-w-md shadow-2xl rounded-2xl bg-white p-8 relative"
                >
                    <motion.h1
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl font-bold text-indigo-700 text-center mb-6"
                    >
                        Welcome Back!
                    </motion.h1>

                    <form onSubmit={handleSignIn} className="flex flex-col gap-4">
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <label className="block text-gray-700 font-semibold">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
                                ref={emailRef}
                                required
                                className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 outline-none"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <label className="block text-gray-700 font-semibold">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                required
                                minLength={8}
                                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                                title="Must include uppercase, lowercase, and number"
                                className="w-full p-3 rounded-lg border border-gray-300 focus:border-indigo-500 outline-none"
                            />
                        </motion.div>

                        {error && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-red-500 text-sm text-center"
                            >
                                {error}
                            </motion.p>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            className="bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-indigo-700"
                        >
                            Login
                        </motion.button>
                    </form>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-center mt-4"
                    >
                        <Link to="/register" className="text-sm text-indigo-600">
                            New to this website? <span className='hover:underline'>Register</span>
                        </Link>
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleGoogleLogin}
                        className="mt-6 w-full flex items-center justify-center gap-2 py-3 border rounded-lg text-gray-700 bg-white shadow hover:bg-gray-50"
                    >

                        <svg aria-label="Google logo" width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <g>
                                <path d="m0 0H512V512H0" fill="#fff"></path>
                                <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
                                <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
                                <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
                                <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
                            </g>
                        </svg>
                        <span>Continue with Google</span>

                    </motion.button>
                </motion.div>
            </main>
        </div>
    );
};

export default Login;
