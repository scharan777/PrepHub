"use client";
import { useState } from "react";
import { questions } from "./questions";  // import from separate file

export default function Interview() {
  const courses = {
    MCA: ["SQL", "Python", "Java", "C", "C++", "MongoDB", "JavaScript", "OS", "Networking", "DBMS"],
    BCA: ["C", "C++", "Java", "Python", "SQL", "DBMS", "OS", "HTML", "CSS", "JavaScript"],
    MCom: ["Accounting", "Finance", "Economics", "Business Law", "Taxation", "Auditing", "Marketing", "Statistics"],
    BCom: ["Accounting", "Economics", "Finance", "Taxation", "Management", "Statistics", "Banking", "Marketing"],
    BTech: ["C", "C++", "Java", "Python", "SQL", "DBMS", "OS", "DSA", "CN", "Software Engineering"],
  };

  

  const [course, setCourse] = useState(null);
  const [subject, setSubject] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[subject][currentQ].answer) {
      setScore(score + 1);
    }
    if (currentQ + 1 < questions[subject].length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-pink-100 p-6">
      
      {!course ? (
        <>
          <h1 className="text-3xl font-bold mb-6 text-purple-700">🎓 Select Your Course</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.keys(courses).map((c) => (
              <button
                key={c}
                onClick={() => setCourse(c)}
                className="bg-purple-500 text-white px-6 py-3 rounded-xl shadow hover:bg-purple-600 transition"
              >
                {c}
              </button>
            ))}
          </div>
           <button
  onClick={() => window.history.back()}
  className="bg-gray-300 px-4 py-2 rounded-lg"
>
  Back
</button>
        </>
      ) : !subject ? (
        <>
          <h2 className="text-2xl font-bold mb-4 text-purple-600">📘 {course} - Select a Subject</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {courses[course].map((subj) => (
              <button
                key={subj}
                onClick={() => setSubject(subj)}
                className="bg-blue-500 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-600 transition"
              >
                {subj}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCourse(null)}
            className="mt-6 bg-gray-400 text-white px-6 py-2 rounded-xl hover:bg-gray-500 transition"
          >
            ⬅ Back to Courses
          </button>
        </>
      ) : !showResult ? (
        <div className="bg-white p-6 rounded-xl shadow-md max-w-lg w-full">
          <h2 className="text-xl font-semibold mb-4 text-purple-600">
            {subject} - Question {currentQ + 1}/{questions[subject].length}
          </h2>
          <p className="mb-4 text-gray-700">{questions[subject][currentQ].q}</p>
          <div className="space-y-2">
            {questions[subject][currentQ].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="block w-full text-left px-4 py-2 bg-purple-100 hover:bg-purple-200 rounded-lg"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">✅ Interview Complete!</h2>
          <p className="text-gray-700 mb-4">
            Your Score: {score}/{questions[subject].length}
          </p>
          <button
            onClick={() => {
              setSubject(null);
              setCurrentQ(0);
              setScore(0);
              setShowResult(false);
            }}
            className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition"
          >
            🔄 Try Another Subject
          </button>
          <button
            onClick={() => {
              setCourse(null);
              setSubject(null);
              setCurrentQ(0);
              setScore(0);
              setShowResult(false);
            }}
            className="ml-4 bg-purple-500 text-white px-6 py-2 rounded-xl hover:bg-purple-600 transition"
          >
            🏠 Back to Courses
          </button>
        </div>
      )}
    </div>
  );
}
