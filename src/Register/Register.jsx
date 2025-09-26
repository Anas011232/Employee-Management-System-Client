import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { FaCamera } from "react-icons/fa";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Authentication/AuthContext";



const Register = () => {
  const { createUser, signInGoogle } = useContext(AuthContext)
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    bank_account_no: "",
    salary: "",
    designation: "",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [localError, setLocalError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFile = (e) => setPhotoFile(e.target.files[0]);

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(pwd)) return "Password must contain at least one uppercase letter.";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return "Password must contain at least one special character.";
    return null;
  };

  const uploadImageToImgbb = async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    if (data.success) return data.data.url;
    else throw new Error("Image upload failed");
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      const res = await signInGoogle();
      const user = res.user;

      const googleUser = {
        name: user.displayName,
        email: user.email,
        photoURL: user?.photoURL || "https://i.ibb.co/default.png",
        role: "Employee",
        bank_account_no: "1111",
        salary: 10000,
        designation: "Employee"
      };

      const response = await fetch("https://emplyee-management-server.vercel.app/users/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(googleUser),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.message || "Google login failed");

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    const passErr = validatePassword(form.password);
    if (passErr) return setLocalError(passErr);
    if (!form.role) return setLocalError("Please select a role (Employee or HR).");

    setLoading(true);
    try {
      let photoURL = "";
      if (photoFile) photoURL = await uploadImageToImgbb(photoFile);

      const response = await fetch("https://emplyee-management-server.vercel.app/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, photoURL }),
      });

      createUser(form.email, form.password)
        .then(result => {
          // console.log(result.user)
          navigate('/dashboard');
        })
        .catch(error => {
          setError(error.message)
        })


      const data = await response.json();
      if (data.success) {
        toast.success("Account created successfully!");
        navigate("/dashboard");
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-50 via-indigo-100 to-indigo-50 px-4 py-12">
      <motion.div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Create an account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full p-3 border rounded-lg" required />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className="w-full p-3 border rounded-lg" required />
          <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="w-full p-3 border rounded-lg" required />
          <select name="role" value={form.role} onChange={handleChange} className="w-full p-3 border rounded-lg" required>
            <option value="">Select Role (Employee / HR)</option>
            <option value="Employee">Employee</option>
            <option value="HR">HR</option>
          </select>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input name="bank_account_no" value={form.bank_account_no} onChange={handleChange} placeholder="Bank account no." className="p-3 border rounded-lg" />
            <input name="salary" value={form.salary} onChange={handleChange} placeholder="Salary" className="p-3 border rounded-lg" />
          </div>
          <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" className="w-full p-3 border rounded-lg" />
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer px-3 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
              <FaCamera />
              <span>Upload Photo</span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
            <div>{photoFile ? photoFile.name : "No file chosen"}</div>
          </div>
          {
            error && <h1 className='text-red-500'>{error} </h1>

          }
          {localError && <div className="text-red-500">{localError}</div>}
          <button type="submit" disabled={loading} className="w-full py-3 bg-indigo-600 text-white rounded-lg">
            {loading ? "Creating..." : "Create Account"}
          </button>

          <Link to="/login"><h1>Already have an account? Please <span className='text-blue-500 underline'>Login</span> </h1></Link>




        </form>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full mt-4 flex items-center justify-center gap-2 py-3 border rounded-lg bg-white hover:bg-gray-100 text-gray-700 font-medium shadow-sm transition"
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
        </button>
      </motion.div>
    </div>
  );
};

export default Register;  