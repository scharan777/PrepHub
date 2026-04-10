"use client";
import Link from "next/link";

export default function Aptitude() {
  const resources = [
    { title: "Aptitude Prep YouTube", url: "https://www.youtube.com/results?search_query=aptitude+test+preparation" },
    { title: "IndiaBix Aptitude", url: "https://www.indiabix.com/aptitude/questions-and-answers/" },
    { title: "GeeksforGeeks Aptitude", url: "https://www.geeksforgeeks.org/aptitude-questions-and-answers/" }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white p-10">
      <h1 className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-6 text-center">
        🧠 Aptitude Test Resources
      </h1>

      {/* General Resources */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg mb-12 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 !text-white">General Aptitude Resources</h2>
        <ul className="list-disc list-inside space-y-3 text-lg">
          {resources.map((res, i) => (
            <li key={i}>
              <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                {res.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Subject Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Link
          href="/aptitude/vocabulary"
          className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-6 rounded-xl shadow-lg hover:scale-105 transition-all text-xl font-semibold text-center"
        >
          📘 Vocabulary
        </Link>
        <Link
          href="/aptitude/logical"
          className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-6 rounded-xl shadow-lg hover:scale-105 transition-all text-xl font-semibold text-center"
        >
          🔎 Logical Reasoning
        </Link>
        <Link
          href="/aptitude/maths"
          className="bg-gradient-to-r from-pink-500 to-red-600 px-6 py-6 rounded-xl shadow-lg hover:scale-105 transition-all text-xl font-semibold text-center"
        >
          ➗ Maths
        </Link>
      </div>

     <button
     onClick={() => window.history.back()}
     className="bg-gray-300 text-black px-4 py-2 rounded-lg"
      >
       Back
     </button>

    </main>
  );
}
