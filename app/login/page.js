// 'use client'; // required for using useRouter in Next.js app directory

// import { useRouter } from 'next/navigation';

// export default function Login() {
//     const router = useRouter();

//     const handleLogin = (e) => {
//         e.preventDefault(); // prevent page reload
//         // Normally you'd check credentials here...
//         router.push('/'); // redirect to home page
//     };

//     return (
//         <div className="flex flex-col items-center justify-center min-h-screen bg-green-100">
//             <h1 className="text-3xl font-bold mb-6 text-green-600">Login</h1>
//             <form 
//                 onSubmit={handleLogin} 
//                 className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-80"
//             >
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     className="w-full mb-4 p-2 border rounded"
//                 />
//                 <input
//                     type="password"
//                     placeholder="Password"
//                     className="w-full mb-4 p-2 border rounded"
//                 />
//                 <button 
//                     type="submit"
//                     className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
//                 >
//                     Login
//                 </button>
//             </form>
//         </div>
//     );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch("/api/login", {
    method: "POST",
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (res.ok) {
    // Save token & user in browser
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login successful!");
    router.push("/dashboard"); // redirect to dashboard
  } else {
    alert(data.error);
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        className="bg-white p-8 shadow-md rounded-lg w-96"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-blue-600 text-white w-full p-3 rounded-lg">
          Login
        </button>
      </form>
    </div>
  );
}

