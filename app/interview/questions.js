// questions.js
export const questions = {
  // ---------------- MCA ----------------
  SQL: [
    { q: "Which SQL command retrieves data?", options: ["SELECT", "UPDATE", "INSERT", "DELETE"], answer: "SELECT" },
    { q: "Which clause filters records?", options: ["ORDER BY", "WHERE", "GROUP BY", "HAVING"], answer: "WHERE" },
    { q: "What is a primary key?", options: ["Unique identifier", "Duplicate value", "Foreign key", "Index"], answer: "Unique identifier" },
    { q: "Which keyword sorts results?", options: ["ORDER BY", "GROUP BY", "SORT", "HAVING"], answer: "ORDER BY" },
    { q: "Which operator is used with NULL?", options: ["=", "==", "IS", "<>"], answer: "IS" },
  ],
  Python: [
    { q: "Which keyword defines a function?", options: ["func", "def", "function", "lambda"], answer: "def" },
    { q: "Which collection type is immutable?", options: ["List", "Tuple", "Set", "Dict"], answer: "Tuple" },
    { q: "What is Python's GIL?", options: ["Global Interpreter Lock", "Global Input Layer", "General Instance Lock", "Global Index Library"], answer: "Global Interpreter Lock" },
    { q: "Which operator is used for floor division?", options: ["/", "//", "%", "**"], answer: "//" },
    { q: "What does PEP stand for?", options: ["Python Enhancement Proposal", "Python Execution Process", "Programming Environment Protocol", "Python Evaluation Plan"], answer: "Python Enhancement Proposal" },
  ],
  Java: [
    { q: "Which keyword defines a class?", options: ["class", "Class", "struct", "def"], answer: "class" },
    { q: "Which operator compares objects?", options: ["==", "equals()", "compare()", "==="], answer: "equals()" },
    { q: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Variable Model", "Java Version Manager", "Java Visual Model"], answer: "Java Virtual Machine" },
    { q: "Which access modifier makes members visible everywhere?", options: ["public", "private", "protected", "default"], answer: "public" },
    { q: "Which package is imported by default?", options: ["java.io", "java.net", "java.lang", "java.util"], answer: "java.lang" },
  ],
  C: [
    { q: "Which symbol declares a pointer?", options: ["&", "*", "%", "$"], answer: "*" },
    { q: "Which function prints to console?", options: ["print()", "printf()", "cout", "println()"], answer: "printf()" },
    { q: "Which loop executes at least once?", options: ["for", "while", "do-while", "foreach"], answer: "do-while" },
    { q: "Which header file is needed for printf?", options: ["stdlib.h", "stdio.h", "string.h", "math.h"], answer: "stdio.h" },
    { q: "Which keyword allocates memory dynamically?", options: ["malloc", "alloc", "calloc", "new"], answer: "malloc" },
  ],
  "C++": [
    { q: "Which operator is overloaded for input?", options: ["<<", ">>", "->", "::"], answer: ">>" },
    { q: "Which feature allows same function name?", options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"], answer: "Polymorphism" },
    { q: "Which keyword is used for inheritance?", options: ["inherits", "base", "extends", ":",], answer: ":" },
    { q: "Which function is a constructor?", options: ["Same as class name", "init()", "construct()", "start()"], answer: "Same as class name" },
    { q: "Which library supports vectors?", options: ["<vector>", "<list>", "<map>", "<set>"], answer: "<vector>" },
  ],
  MongoDB: [
    { q: "MongoDB stores data as?", options: ["Tables", "Documents", "Rows", "Columns"], answer: "Documents" },
    { q: "Which format does MongoDB use?", options: ["JSON", "BSON", "XML", "CSV"], answer: "BSON" },
    { q: "Which method inserts a document?", options: ["insert()", "add()", "push()", "save()"], answer: "insert()" },
    { q: "Which command shows all databases?", options: ["show dbs", "list dbs", "db.show()", "dbs()"], answer: "show dbs" },
    { q: "What is default MongoDB port?", options: ["3306", "27017", "1521", "8080"], answer: "27017" },
  ],
  JavaScript: [
    { q: "Which keyword declares a variable?", options: ["var", "let", "const", "all of these"], answer: "all of these" },
    { q: "Which symbol is used for strict equality?", options: ["==", "===", "=", "!=",], answer: "===" },
    { q: "Which function converts string to int?", options: ["Number()", "parseInt()", "int()", "toInt()"], answer: "parseInt()" },
    { q: "What is typeof null?", options: ["null", "object", "undefined", "boolean"], answer: "object" },
    { q: "Which loop iterates over object keys?", options: ["for-in", "for-of", "foreach", "map"], answer: "for-in" },
  ],
  OS: [
    { q: "Which OS is open-source?", options: ["Windows", "Linux", "MacOS", "DOS"], answer: "Linux" },
    { q: "Which is not a scheduling algorithm?", options: ["FCFS", "SJF", "Round Robin", "FIFO"], answer: "FIFO" },
    { q: "What does deadlock mean?", options: ["Process stuck", "Memory leak", "I/O error", "Power off"], answer: "Process stuck" },
    { q: "Which manages memory?", options: ["CPU", "MMU", "Cache", "Register"], answer: "MMU" },
    { q: "Which command lists files in Linux?", options: ["ls", "dir", "list", "show"], answer: "ls" },
  ],
  Networking: [
    { q: "Which protocol is connection-oriented?", options: ["TCP", "UDP", "IP", "ICMP"], answer: "TCP" },
    { q: "Which layer is IP in OSI?", options: ["Network", "Transport", "Data Link", "Session"], answer: "Network" },
    { q: "Which device connects networks?", options: ["Hub", "Router", "Switch", "Bridge"], answer: "Router" },
    { q: "Which protocol sends email?", options: ["SMTP", "HTTP", "FTP", "IMAP"], answer: "SMTP" },
    { q: "Which is IPv6 address size?", options: ["32-bit", "64-bit", "128-bit", "256-bit"], answer: "128-bit" },
  ],
  DBMS: [
    { q: "Which is not a DBMS?", options: ["MySQL", "Oracle", "MongoDB", "HTML"], answer: "HTML" },
    { q: "Which language is used to query DB?", options: ["DML", "DDL", "DCL", "SQL"], answer: "SQL" },
    { q: "Which ensures no duplicate rows?", options: ["PRIMARY KEY", "FOREIGN KEY", "INDEX", "CHECK"], answer: "PRIMARY KEY" },
    { q: "Which normal form removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: "3NF" },
    { q: "Which command deletes table?", options: ["DELETE", "DROP", "REMOVE", "TRUNCATE"], answer: "DROP" },
  ],

  // ---------------- BCA ----------------
  HTML: [
    { q: "Which tag creates a hyperlink?", options: ["<a>", "<link>", "<href>", "<p>"], answer: "<a>" },
    { q: "Which tag inserts a line break?", options: ["<lb>", "<br>", "<line>", "<break>"], answer: "<br>" },
    { q: "Which tag displays image?", options: ["<image>", "<img>", "<pic>", "<src>"], answer: "<img>" },
    { q: "Which is semantic tag?", options: ["<div>", "<span>", "<article>", "<b>"], answer: "<article>" },
    { q: "Which attribute sets image path?", options: ["src", "href", "link", "alt"], answer: "src" },
  ],
  CSS: [
    { q: "Which property changes text color?", options: ["font-color", "color", "text-color", "bgcolor"], answer: "color" },
    { q: "Which selector selects id?", options: [".", "#", ":", "*"], answer: "#" },
    { q: "Which property makes text bold?", options: ["font-weight", "text-bold", "weight", "bold"], answer: "font-weight" },
    { q: "Which unit is relative to parent?", options: ["px", "em", "cm", "%"], answer: "em" },
    { q: "Which property sets background?", options: ["background-color", "bg", "bgcolor", "color"], answer: "background-color" },
  ],

  // ---------------- MCom ----------------
  Accounting: [
    { q: "Which is the accounting equation?", options: ["Assets=Liabilities+Equity", "Assets=Revenue", "Assets=Expenses", "Assets=Profit"], answer: "Assets=Liabilities+Equity" },
    { q: "Which book records daily transactions?", options: ["Ledger", "Journal", "Trial Balance", "Cashbook"], answer: "Journal" },
    { q: "Which concept assumes business will continue?", options: ["Going Concern", "Accrual", "Conservatism", "Matching"], answer: "Going Concern" },
    { q: "Which statement shows profit?", options: ["Balance Sheet", "P&L Account", "Ledger", "Journal"], answer: "P&L Account" },
    { q: "Depreciation is?", options: ["Increase in asset", "Decrease in asset", "Liability", "Revenue"], answer: "Decrease in asset" },
  ],
  Finance: [
    { q: "Which ratio shows liquidity?", options: ["Current Ratio", "Debt Ratio", "P/E Ratio", "ROI"], answer: "Current Ratio" },
    { q: "Which market trades new securities?", options: ["Primary", "Secondary", "Money", "Forex"], answer: "Primary" },
    { q: "Which rate is charged by RBI?", options: ["Repo Rate", "Interest", "GST", "Excise"], answer: "Repo Rate" },
    { q: "Which investment is risk-free?", options: ["FD", "Shares", "Govt Bonds", "Real Estate"], answer: "Govt Bonds" },
    { q: "NPV stands for?", options: ["Net Present Value", "Net Profit Value", "New Present Value", "Net Price Value"], answer: "Net Present Value" },
  ],

  // ---------------- BCom ----------------
  Economics: [
    { q: "Who is the father of Economics?", options: ["Adam Smith", "Keynes", "Marshall", "Ricardo"], answer: "Adam Smith" },
    { q: "Which curve shows demand?", options: ["Demand curve", "Supply curve", "IS curve", "LM curve"], answer: "Demand curve" },
    { q: "GDP stands for?", options: ["Gross Domestic Product", "Gross Development Product", "Good Domestic Product", "Gross Demand Product"], answer: "Gross Domestic Product" },
    { q: "Which economy is India?", options: ["Command", "Mixed", "Capitalist", "Socialist"], answer: "Mixed" },
    { q: "Law of demand shows relation between?", options: ["Price & Quantity", "Supply & Demand", "Income & Demand", "Cost & Profit"], answer: "Price & Quantity" },
  ],

  // ---------------- BTech ----------------
  DSA: [
    { q: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
    { q: "Which traversal is LNR?", options: ["Inorder", "Preorder", "Postorder", "Level"], answer: "Inorder" },
    { q: "Which has O(1) search?", options: ["Array", "LinkedList", "HashTable", "Tree"], answer: "HashTable" },
    { q: "Which algorithm is divide and conquer?", options: ["Merge Sort", "Bubble Sort", "Selection Sort", "Insertion Sort"], answer: "Merge Sort" },
    { q: "Which data structure uses LIFO?", options: ["Stack", "Queue", "Heap", "Graph"], answer: "Stack" },
  ],
  CN: [
    { q: "What does IP stand for?", options: ["Internet Protocol", "Internal Protocol", "Internet Process", "Intranet Protocol"], answer: "Internet Protocol" },
    { q: "Which device works at data link layer?", options: ["Hub", "Switch", "Router", "Bridge"], answer: "Switch" },
    { q: "Which protocol is secure for web?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], answer: "HTTPS" },
    { q: "Which OSI layer handles encryption?", options: ["Session", "Presentation", "Application", "Transport"], answer: "Presentation" },
    { q: "Which command checks connectivity?", options: ["ping", "ipconfig", "tracert", "netstat"], answer: "ping" },
  ],
  "Software Engineering": [
    { q: "Which is first phase of SDLC?", options: ["Design", "Testing", "Requirement Analysis", "Coding"], answer: "Requirement Analysis" },
    { q: "Which model is oldest?", options: ["Waterfall", "Agile", "Spiral", "V-Model"], answer: "Waterfall" },
    { q: "Which diagram is UML?", options: ["Class Diagram", "Pie Chart", "Histogram", "ER Diagram"], answer: "Class Diagram" },
    { q: "Which testing ensures each module works?", options: ["Unit Testing", "Integration Testing", "System Testing", "Acceptance Testing"], answer: "Unit Testing" },
    { q: "Which term means fixing errors?", options: ["Debugging", "Compiling", "Executing", "Testing"], answer: "Debugging" },
  ],
};
