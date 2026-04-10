"use client";
import { useState } from "react";

const companyData = {
  TCS: {
    process: "TCS recruitment has 4 rounds: Aptitude Test, Technical Interview, Managerial Interview, and HR Interview.",
    questions: [
      "What is the time complexity of binary search?",
      "Explain OOPs concepts with examples.",
      "What is normalization in DBMS?"
    ],
    resources: [
      { title: "TCS NQT Prep (YouTube)", url: "https://www.youtube.com/results?search_query=TCS+NQT+preparation" },
      { title: "TCS Coding Questions", url: "https://www.geeksforgeeks.org/tcs-coding-questions/" }
    ]
  },
  Infosys: {
    process: "Infosys process usually includes Aptitude Test, Technical Interview, and HR Interview.",
    questions: [
      "What are pointers in C?",
      "Difference between Java and Python?",
      "What is DBMS indexing?"
    ],
    resources: [
      { title: "Infosys Interview Prep", url: "https://www.youtube.com/results?search_query=Infosys+interview+questions" },
      { title: "Infosys Prep Material", url: "https://www.geeksforgeeks.org/infosys-interview-experience/" }
    ]
  },
  Wipro: {
    process: "Wipro has Online Test, Technical Interview, and HR Interview.",
    questions: [
      "Explain polymorphism in OOP.",
      "What are SQL joins?",
      "Explain difference between TCP and UDP."
    ],
    resources: [
      { title: "Wipro Interview Prep", url: "https://www.geeksforgeeks.org/wipro-interview-questions/" },
      { title: "Wipro NTH Prep", url: "https://www.youtube.com/results?search_query=Wipro+NTH+exam+prep" }
    ]
  },
  HCL: {
    process: "HCL process includes Aptitude Test, Technical Round, HR Round.",
    questions: [
      "What is multithreading?",
      "Explain OS deadlock conditions.",
      "What is cloud computing?"
    ],
    resources: [
      { title: "HCL Interview Prep", url: "https://www.geeksforgeeks.org/hcl-interview-questions/" },
      { title: "HCL Prep (YouTube)", url: "https://www.youtube.com/results?search_query=HCL+interview+questions" }
    ]
  },
  "Tech Mahindra": {
    process: "Tech Mahindra includes Aptitude, Essay Writing, Technical Interview, HR Interview.",
    questions: [
      "Explain encapsulation.",
      "What is foreign key in SQL?",
      "Explain computer networks layers."
    ],
    resources: [
      { title: "Tech Mahindra Prep", url: "https://www.geeksforgeeks.org/tech-mahindra-interview-questions/" },
      { title: "TechM Aptitude Prep", url: "https://www.youtube.com/results?search_query=Tech+Mahindra+aptitude" }
    ]
  },
  Cognizant: {
    process: "Cognizant has Online Test, Technical Round, HR Round.",
    questions: [
      "What is inheritance?",
      "Explain OSI model.",
      "What is big data?"
    ],
    resources: [
      { title: "Cognizant Interview Prep", url: "https://www.geeksforgeeks.org/cognizant-interview-questions/" },
      { title: "Cognizant Prep (YouTube)", url: "https://www.youtube.com/results?search_query=Cognizant+interview+questions" }
    ]
  },
  Capgemini: {
    process: "Capgemini process includes Game-based Aptitude, Technical Interview, HR Interview.",
    questions: [
      "What is abstraction?",
      "What are triggers in SQL?",
      "What is Agile methodology?"
    ],
    resources: [
      { title: "Capgemini Prep", url: "https://www.geeksforgeeks.org/capgemini-interview-questions/" },
      { title: "Capgemini Game Test", url: "https://www.youtube.com/results?search_query=Capgemini+game+based+aptitude" }
    ]
  },
  Accenture: {
    process: "Accenture process includes Cognitive Ability Test, Technical Interview, HR Interview.",
    questions: [
      "What is SDLC?",
      "Explain exception handling in Java.",
      "What is REST API?"
    ],
    resources: [
      { title: "Accenture Prep", url: "https://www.geeksforgeeks.org/accenture-interview-questions/" },
      { title: "Accenture Aptitude (YouTube)", url: "https://www.youtube.com/results?search_query=Accenture+aptitude" }
    ]
  },
  IBM: {
    process: "IBM includes Online Test, Technical Round, HR Round.",
    questions: [
      "Explain cloud computing models.",
      "What is Java garbage collection?",
      "Explain ACID properties in DBMS."
    ],
    resources: [
      { title: "IBM Interview Questions", url: "https://www.geeksforgeeks.org/ibm-interview-questions/" },
      { title: "IBM Prep (YouTube)", url: "https://www.youtube.com/results?search_query=IBM+interview+questions" }
    ]
  },
  Oracle: {
    process: "Oracle includes Online Test, Technical Interviews, and HR Round.",
    questions: [
      "Explain PL/SQL.",
      "What are indexes in DBMS?",
      "What is normalization?"
    ],
    resources: [
      { title: "Oracle Prep", url: "https://www.geeksforgeeks.org/oracle-interview-questions/" },
      { title: "Oracle SQL Tutorial", url: "https://www.youtube.com/results?search_query=Oracle+SQL+tutorial" }
    ]
  },
  Microsoft: {
    process: "Microsoft recruitment includes Online Test, 3-4 Technical Interviews, and HR Round.",
    questions: [
      "Implement binary tree traversal.",
      "What is multithreading in C#?",
      "Explain design patterns."
    ],
    resources: [
      { title: "Microsoft Interview Prep", url: "https://www.geeksforgeeks.org/microsoft-interview-questions/" },
      { title: "Microsoft DSA Prep", url: "https://www.youtube.com/results?search_query=Microsoft+DSA+interview" }
    ]
  },
  Google: {
    process: "Google has Online Coding Test, 4-5 Technical Rounds, and HR Round.",
    questions: [
      "Solve graph shortest path problem.",
      "What is distributed computing?",
      "Explain Big-O notation."
    ],
    resources: [
      { title: "Google Interview Prep", url: "https://www.geeksforgeeks.org/google-interview-questions/" },
      { title: "Google Coding Prep", url: "https://www.youtube.com/results?search_query=Google+coding+interview" }
    ]
  },
  Amazon: {
    process: "Amazon has Online Assessment, Technical Interviews, Bar Raiser, and HR Interview.",
    questions: [
      "Implement LRU cache.",
      "What is AWS EC2?",
      "Explain HashMap internals."
    ],
    resources: [
      { title: "Amazon Interview Prep", url: "https://www.geeksforgeeks.org/amazon-interview-questions/" },
      { title: "Amazon SDE Prep", url: "https://www.youtube.com/results?search_query=Amazon+SDE+interview" }
    ]
  },
  Facebook: {
    process: "Facebook (Meta) has Online Coding Test, Technical Interviews, and HR Interview.",
    questions: [
      "Design a social media feed.",
      "What is concurrency?",
      "Explain TCP vs UDP."
    ],
    resources: [
      { title: "Facebook Interview Prep", url: "https://www.geeksforgeeks.org/meta-facebook-interview-questions/" },
      { title: "Meta Prep (YouTube)", url: "https://www.youtube.com/results?search_query=Facebook+interview+prep" }
    ]
  },
  Apple: {
    process: "Apple has Online Test, Technical Interviews, System Design, and HR Interview.",
    questions: [
      "What is memory management in OS?",
      "Explain MVC architecture.",
      "What is iOS Swift?"
    ],
    resources: [
      { title: "Apple Interview Prep", url: "https://www.geeksforgeeks.org/apple-interview-questions/" },
      { title: "Apple System Design", url: "https://www.youtube.com/results?search_query=Apple+system+design" }
    ]
  },
  Deloitte: {
    process: "Deloitte has Online Aptitude Test, Technical Interview, and HR Interview.",
    questions: [
      "What is ERP?",
      "Explain Agile methodology.",
      "What are SQL joins?"
    ],
    resources: [
      { title: "Deloitte Prep", url: "https://www.geeksforgeeks.org/deloitte-interview-questions/" },
      { title: "Deloitte Interview (YouTube)", url: "https://www.youtube.com/results?search_query=Deloitte+interview" }
    ]
  },
  SAP: {
    process: "SAP includes Online Test, Technical Interviews, and HR Round.",
    questions: [
      "What is SAP HANA?",
      "Explain database transactions.",
      "What is OOP?"
    ],
    resources: [
      { title: "SAP Prep", url: "https://www.geeksforgeeks.org/sap-interview-questions/" },
      { title: "SAP Basics (YouTube)", url: "https://www.youtube.com/results?search_query=SAP+interview+questions" }
    ]
  },
  Adobe: {
    process: "Adobe has Online Coding Test, Technical Rounds, and HR Round.",
    questions: [
      "What is polymorphism?",
      "Explain DBMS indexing.",
      "What is JVM?"
    ],
    resources: [
      { title: "Adobe Interview Prep", url: "https://www.geeksforgeeks.org/adobe-interview-questions/" },
      { title: "Adobe Coding Prep", url: "https://www.youtube.com/results?search_query=Adobe+coding+interview" }
    ]
  },
  Intel: {
    process: "Intel has Online Test, Technical Interview, and HR Round.",
    questions: [
      "What is semiconductor memory?",
      "Explain microprocessor architecture.",
      "What is cache memory?"
    ],
    resources: [
      { title: "Intel Interview Prep", url: "https://www.geeksforgeeks.org/intel-interview-questions/" },
      { title: "Intel Prep (YouTube)", url: "https://www.youtube.com/results?search_query=Intel+interview" }
    ]
  },
  Siemens: {
    process: "Siemens includes Online Test, Technical Rounds, and HR Interview.",
    questions: [
      "What is embedded systems?",
      "Explain PLC programming.",
      "What is IoT?"
    ],
    resources: [
      { title: "Siemens Prep", url: "https://www.geeksforgeeks.org/siemens-interview-questions/" },
      { title: "Siemens Basics (YouTube)", url: "https://www.youtube.com/results?search_query=Siemens+interview+questions" }
    ]
  }
};

export default function Companies() {
  const [selectedCompany, setSelectedCompany] = useState(null);

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white p-8">
      <h1 className="text-4xl sm:text-5xl font-bold mb-10 text-teal-300 drop-shadow-lg">
        🏢 Select a Company
      </h1>

      {/* Company Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full max-w-5xl mb-12">
        {Object.keys(companyData).map((company) => (
          <button
            key={company}
            onClick={() => setSelectedCompany(company)}
            className={`px-6 py-4 rounded-xl shadow-lg text-lg font-semibold transition-all duration-300 
              ${selectedCompany === company 
                ? "bg-gradient-to-r from-yellow-500 to-orange-600 scale-105" 
                : "bg-gradient-to-r from-teal-500 to-blue-600 hover:scale-105"}`}
          >
            {company}
          </button>
        ))}
      </div>

      {/* Company Details */}
      {selectedCompany && (
        <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-3xl text-left animate-fade-in">
          <h2 className="text-3xl font-bold text-purple-300 mb-4">
            {selectedCompany} – Recruitment Process
          </h2>
          <p className="text-lg mb-6">{companyData[selectedCompany].process}</p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button
              onClick={() => alert(companyData[selectedCompany].questions.join("\n"))}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 rounded-xl shadow hover:scale-105 transition-all font-semibold"
            >
              📘 See Previous Questions
            </button>
            <button
              onClick={() => window.open(companyData[selectedCompany].resources[0].url, "_blank")}
              className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3 rounded-xl shadow hover:scale-105 transition-all font-semibold"
            >
              🎯 Study Resources
            </button>
          </div>

          {/* Extra Resource Links */}
          <ul className="mt-6 list-disc list-inside space-y-2 text-blue-300">
            {companyData[selectedCompany].resources.map((res, i) => (
              <li key={i}>
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {res.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
  onClick={() => window.history.back()}
  className="bg-gray-300 text-black px-4 py-2 rounded-lg"
>
  Back
</button>

    </main>
  );
}
