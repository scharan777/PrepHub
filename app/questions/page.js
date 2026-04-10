"use client";

import { useState } from "react";

export default function Questions() {
  const topics = {
    "HR Interview": [
      {
        question: "Tell me about yourself.",
        answer: "A brief overview of your education, experience, and interests aligned with the job."
      },
      {
        question: "Why do you want to work at our company?",
        answer: "Mention the company's values, culture, and how it aligns with your career goals."
      },
      {
        question: "What are your strengths?",
        answer: "Focus on job-relevant strengths like teamwork, leadership, or technical skills."
      },
      {
        question: "What are your weaknesses?",
        answer: "Mention a real weakness and how you are working to improve it."
      },
      {
        question: "Where do you see yourself in 5 years?",
        answer: "Speak about professional growth and goals that align with the company."
      },
      {
        question: "Why should we hire you?",
        answer: "Summarize your experience, skills, and eagerness to contribute."
      },
      {
        question: "Describe a challenge you've faced and how you handled it.",
        answer: "Use the STAR method (Situation, Task, Action, Result)."
      },
      {
        question: "Are you willing to relocate?",
        answer: "Be honest and explain your flexibility or constraints."
      },
      {
        question: "What are your salary expectations?",
        answer: "Give a reasonable range based on industry standards."
      },
      {
        question: "Do you have any questions for us?",
        answer: "Ask about growth, culture, or team structure to show interest."
      }
    ],
    "Group Discussion": [
      {
        question: "Is social media a boon or bane?",
        answer: "It offers communication and marketing benefits but can harm mental health and privacy."
      },
      {
        question: "Should homework be abolished?",
        answer: "Arguments vary based on learning outcomes vs. stress on students."
      },
      {
        question: "Online education vs. traditional education.",
        answer: "Online is flexible; traditional offers discipline and face-to-face learning."
      },
      {
        question: "Is technology making us lazy?",
        answer: "It simplifies life but may reduce physical activity and mental effort."
      },
      {
        question: "Women empowerment in India.",
        answer: "Progress is evident, but gender inequality still exists in many areas."
      },
      {
        question: "Is India ready for a cashless economy?",
        answer: "Urban areas are progressing, but rural adoption is still a challenge."
      },
      {
        question: "Impact of AI on employment.",
        answer: "AI automates tasks, creating new jobs while phasing out some old ones."
      },
      {
        question: "Importance of time management.",
        answer: "Time management boosts productivity and reduces stress."
      },
      {
        question: "How can we stop brain drain?",
        answer: "By improving job opportunities, research, and working conditions domestically."
      },
      {
        question: "Role of youth in politics.",
        answer: "Youth can bring fresh ideas and energy to political systems."
      }
    ],
    "Communication Skills": [
      {
        question: "What is effective communication?",
        answer: "Clear, concise, and purpose-driven exchange of information."
      },
      {
        question: "What are the 7 Cs of communication?",
        answer: "Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous."
      },
      {
        question: "How to improve listening skills?",
        answer: "Be attentive, avoid interrupting, and give feedback."
      },
      {
        question: "What is body language?",
        answer: "Non-verbal cues like posture, gestures, and facial expressions."
      },
      {
        question: "How important is tone in communication?",
        answer: "Tone conveys emotions and intent beyond words."
      },
      {
        question: "What is the role of feedback?",
        answer: "Feedback helps clarify understanding and improve future communication."
      },
      {
        question: "How to handle criticism?",
        answer: "Stay calm, listen actively, and learn from constructive feedback."
      },
      {
        question: "What is assertive communication?",
        answer: "Expressing opinions confidently while respecting others."
      },
      {
        question: "Difference between verbal and non-verbal communication?",
        answer: "Verbal uses words; non-verbal includes body language, tone, and gestures."
      },
      {
        question: "Tips for public speaking?",
        answer: "Practice, know your audience, and maintain eye contact."
      }
    ]
  
    // [All your question-answer data here...]
  };

  const [selectedTopic, setSelectedTopic] = useState("HR Interview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white p-8">
      <h1 className="text-4xl font-bold text-yellow-600 mb-8 text-center">
        Practice Questions
      </h1>

      <div className="flex justify-center space-x-4 mb-8">
        {Object.keys(topics).map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-5 py-2 rounded-full font-semibold transition ${
              selectedTopic === topic
                ? "bg-yellow-500 text-white"
                : "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-yellow-600 mb-4">
          {selectedTopic}
        </h2>
        <ul className="space-y-4">
          {topics[selectedTopic].map((item, index) => (
            <li key={index} className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="font-semibold text-gray-800 mb-1">
                Q{index + 1}: {item.question}
              </p>
              <p className="text-gray-600">A: {item.answer}</p>
            </li>
          ))}
        </ul>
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
