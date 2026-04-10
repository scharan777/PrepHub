"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [lastLogin, setLastLogin] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!u || !token) {
      router.push("/login");
      return;
    }

    const userObj = JSON.parse(u);
    setUser(userObj);

    // Fetch latest login entry
    fetch(`/api/login-history?email=${userObj.email}`)
      .then(res => res.json())
      .then(data => {
        if (data.lastLogin) setLastLogin(data.lastLogin);
      });

  }, [router]);

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white max-w-lg mx-auto p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold mb-5 text-gray-800">
          Your Profile
        </h1>

        <div className="space-y-4 text-lg">

          <p>
            <span className="font-semibold">Name:</span> {user.name}
          </p>

          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>

          <p>
            <span className="font-semibold">Last Login:</span>{" "}
            {lastLogin ? new Date(lastLogin).toLocaleString() : "Loading..."}
          </p>

        </div>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            router.push("/");
          }}
          className="mt-8 bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>
      <button
  onClick={() => window.history.back()}
  className="bg-gray-300 text-black px-4 py-2 rounded-lg"
>
  Back
</button>

    </div>
  );
}
