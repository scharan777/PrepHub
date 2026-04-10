// "use client";
// import { useState } from "react";

// export default function Home() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Hello! 👋 I'm your PrepHub Assistant. How can I help you today?" }
//   ]);
//   const [input, setInput] = useState("");

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const newMessages = [...messages, { sender: "user", text: input }];
//     setMessages(newMessages);
//     setInput("");

//     try {
//       const res = await fetch("/api/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: input }),
//       });

//       const data = await res.json();
//       setMessages([...newMessages, { sender: "bot", text: data.reply }]);
//     } catch (err) {
//       setMessages([...newMessages, { sender: "bot", text: "⚠️ Error connecting to AI" }]);
//     }
//   };

//   return (
//     <main className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-gradient-to-br from-purple-800 via-indigo-900 to-blue-900 font-poppins">
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/40 z-0"></div>

//       {/* Hero Content */}
//       <div className="relative z-10 flex flex-col items-center max-w-3xl">
//         <h1 className="text-6xl sm:text-7xl md:text-8xl font-playfair font-extrabold text-white mb-6 leading-tight tracking-tight drop-shadow-xl">
//           Welcome to <span className="text-purple-300">PrepHub</span>
//         </h1>

//         <p className="text-xl sm:text-2xl md:text-3xl text-gray-200 mb-12 drop-shadow-lg font-light tracking-wide">
//           Your Interview Success Partner <br />
//           Practice. Learn. Succeed.
//         </p>

//         {/* Navigation Buttons */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg animate-fade-in-up">
//           <a href="/dashboard" className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Dashboard
//           </a>
//           <a href="/login" className="bg-gradient-to-r from-green-400 to-green-600 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Login
//           </a>
//           <a href="/signup" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Sign Up
//           </a>
//           <a href="/questions" className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Questions
//           </a>
//           <a href="/companies" className="bg-gradient-to-r from-teal-400 to-teal-600 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Companies
//           </a>
//           <a href="/aptitude" className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Aptitude Test
//           </a>
//           <a href="/interview" className="col-span-1 sm:col-span-2 bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-4 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300 text-lg font-semibold tracking-wide">
//             Start Mock Interview
//           </a>
//         </div>
//       </div>

//       {/* Chatbot Floating Button */}
//       <div className="fixed bottom-6 right-6 z-50">
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transform transition-all duration-300"
//         >
//           {isOpen ? "✖ Close Chat" : "💬 Chat with AI"}
//         </button>

//         {isOpen && (
//           <div className="mt-4 w-80 bg-white text-gray-800 rounded-xl shadow-2xl flex flex-col">
//             <div className="p-4 font-semibold text-purple-700 border-b">🤖 PrepHub Assistant</div>
//             <div className="flex-1 p-4 h-64 overflow-y-auto space-y-2">
//               {messages.map((msg, i) => (
//                 <div
//                   key={i}
//                   className={`p-2 rounded-lg max-w-[75%] ${msg.sender === "user"
//                     ? "bg-indigo-500 text-white ml-auto"
//                     : "bg-gray-200 text-gray-800"
//                     }`}
//                 >
//                   {msg.text}
//                 </div>
//               ))}
//             </div>
//             <div className="flex border-t">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                 className="flex-1 p-2 outline-none rounded-bl-xl"
//                 placeholder="Type your message..."
//               />
//               <button
//                 onClick={sendMessage}
//                 className="bg-indigo-600 text-white px-4 py-2 rounded-br-xl hover:bg-indigo-700"
//               >
//                 ➤
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }


// app/page.js

"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-10 w-full max-w-md text-center">
        
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Welcome to PrepHub
        </h1>

        <p className="text-gray-600 mb-8">
          Your AI-powered interview and placement preparation platform.
        </p>

        {/* Login Button */}
        <Link
          href="/login"
          className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mb-4"
        >
          Login
        </Link>

        {/* Signup Button */}
        <Link
          href="/signup"
          className="block w-full border border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
        >
          Sign Up
        </Link>

      </div>
    </div>
  );
}
