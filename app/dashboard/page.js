
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ChatBot from "../components/ChatBot";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem("user");

    if (!u) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(u));
  }, [router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed p-6"
    style={{ backgroundImage: "url('/interv.jpg')" }}
    >
      <h1 className="text-3xl font-bold mb-6">
        Welcome, {user.name}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/profile"
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-orange-600">Profile</h2>
           <p className="text-gray-600">View your account information.</p>
        </Link>


        <Link
          href="/aptitude"
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-blue-600">Aptitude</h2>
          <p className="text-gray-600">Practice aptitude questions.</p>
        </Link>

        <Link
          href="/companies"
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-green-600">Companies</h2>
          <p className="text-gray-600">Company-wise interview questions.</p>
        </Link>

        <Link
          href="/interview"
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-purple-600">Interview</h2>
          <p className="text-gray-600">AI mock interviews.</p>
        </Link>

        <Link
          href="/questions"
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-red-600">Questions</h2>
          <p className="text-gray-600">General interview questions.</p>
        </Link>

      </div>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          router.push("/");
        }}
        className="mt-8 bg-red-500 text-white px-4 py-2 rounded-lg"
      >
        Logout
      </button>
      <ChatBot />
    </div>
  );
}


