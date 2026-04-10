// "use client";
// import { useRouter } from "next/navigation";

// export default function Signup() {
//   const router = useRouter();

//   const handleSignup = (e) => {
//     e.preventDefault(); // stop page reload
//     // 👉 here you can add signup logic (API call, validation, etc.)
//     // after successful signup, redirect to login
//     router.push("/login/page.js"); 
//   };

//   return (
//     <div
//       className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
//       style={{ backgroundImage: "url('/1.jpg')" }}
//     >
//       {/* Dark overlay for readability */}
//       <div className="absolute inset-0 bg-black/40"></div>

//       {/* Content */}
//       <div className="relative z-10 text-center">
//         <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg">Sign Up</h1>
//         <form
//           onSubmit={handleSignup}
//           className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 w-80"
//         >
//           <input
//             type="text"
//             placeholder="Name"
//             className="w-full mb-4 p-2 border rounded"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full mb-4 p-2 border rounded"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full mb-4 p-2 border rounded"
//           />
//           <button
//             type="submit"
//             className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/signup", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message || data.error);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form className="bg-white p-8 shadow-md rounded-lg w-96"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 rounded mb-3"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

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
          Create Account
        </button>
      </form>
    </div>
  );
}

