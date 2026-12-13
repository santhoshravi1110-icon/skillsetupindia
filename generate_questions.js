// generate_questions.js
// Generates 1000 curated questions across 8 domains (including Aptitude & Logical Reasoning) with clean coding problems and clear text formatting

export function generate1000Questions() {
  const domains = [
    { name: 'Quantitative & Logical Aptitude', tag: 'aptitude' },
    { name: 'DSA & Algorithms', tag: 'dsa' },
    { name: 'Web Development & Cloud', tag: 'web_cloud' },
    { name: 'AI & Machine Learning', tag: 'ai_ml' },
    { name: 'Cyber Security & Networks', tag: 'cyber_sec' },
    { name: 'Database & SQL Systems', tag: 'db_sql' },
    { name: 'C++ & Systems Programming', tag: 'cpp' },
    { name: 'Java & Enterprise Architecture', tag: 'java' }
  ];

  const questions = [];
  let idCounter = 1;

  // Domain 1: Quantitative & Logical Aptitude
  const aptTemplates = [
    { q: "A train running at a speed of 72 km/hr crosses a pole in 15 seconds. What is the length of the train?", opts: ["300 m", "360 m", "250 m", "200 m"], ans: 0, diff: "Easy" },
    { q: "If A can do a piece of work in 12 days and B can do the same work in 24 days, in how many days can they complete it together?", opts: ["6 days", "8 days", "10 days", "12 days"], ans: 1, diff: "Easy" },
    { q: "Find the next number in the logical series: 4, 9, 19, 39, 79, ?", opts: ["119", "139", "159", "169"], ans: 2, diff: "Medium" },
    { q: "In a certain code language, 'COMPUTER' is written as 'RFUVQNPC'. How is 'MEDICINE' written in that code?", opts: ["EOJDEJFM", "EOJDJEFM", "MFEDJJOE", "MFEJDJOE"], ans: 1, diff: "Medium" },
    { q: "A shopkeeper sells an article for ₹840 at a profit of 20%. What was the cost price of the article?", opts: ["₹700", "₹720", "₹750", "₹680"], ans: 0, diff: "Easy" },
    { q: "If all Bloops are Razzies and all Razzies are Lizzies, are all Bloops definitely Lizzies?", opts: ["Yes, definitely", "No, never", "Cannot be determined", "Only if Lizzies are Bloops"], ans: 0, diff: "Easy" },
    { q: "Two pipes A and B can fill a cistern in 20 and 30 minutes respectively. If both pipes are opened together, how long will it take to fill the tank?", opts: ["10 mins", "12 mins", "15 mins", "18 mins"], ans: 1, diff: "Easy" },
    { q: "The average of 5 consecutive numbers is 27. What is the highest number among them?", opts: ["28", "29", "30", "31"], ans: 1, diff: "Easy" }
  ];

  // Domain 2: DSA
  const dsaTemplates = [
    { q: "What is the worst-case time complexity of QuickSort?", opts: ["O(N log N)", "O(N^2)", "O(N)", "O(log N)"], ans: 1, diff: "Medium" },
    { q: "Which data structure is best suited for implementing a LRU Cache?", opts: ["Queue + Array", "Doubly Linked List + Hash Map", "Stack + Binary Tree", "Min-Heap + Graph"], ans: 1, diff: "Hard" },
    { q: "What is the space complexity of Depth First Search on a balanced binary tree?", opts: ["O(1)", "O(log N)", "O(N)", "O(N^2)"], ans: 1, diff: "Medium" },
    { q: "Which algorithm finds the shortest path in a weighted graph with negative edge weights?", opts: ["Dijkstra's", "Bellman-Ford", "Floyd-Warshall", "Prim's"], ans: 1, diff: "Medium" },
    { q: "In a Max-Heap with N elements, what is the time complexity to insert a new key?", opts: ["O(1)", "O(log N)", "O(N)", "O(N log N)"], ans: 1, diff: "Easy" },
    { q: "What is the time complexity of searching an element in an unsorted array?", opts: ["O(1)", "O(N)", "O(log N)", "O(N^2)"], ans: 1, diff: "Easy" },
    { q: "Which traversal of a Binary Search Tree produces elements in sorted order?", opts: ["Pre-order", "In-order", "Post-order", "Level-order"], ans: 1, diff: "Easy" },
    { q: "What is the amortized time complexity of inserting into a dynamic array (std::vector / ArrayList)?", opts: ["O(1)", "O(N)", "O(log N)", "O(N^2)"], ans: 0, diff: "Medium" }
  ];

  // Domain 3: Web & Cloud
  const webCloudTemplates = [
    { q: "What does the HTTP 403 status code indicate?", opts: ["Not Found", "Forbidden / Unauthorized Access", "Bad Request", "Internal Server Error"], ans: 1, diff: "Easy" },
    { q: "In RESTful architecture, which HTTP method is idempotent and replaces an entire resource?", opts: ["POST", "PUT", "PATCH", "DELETE"], ans: 1, diff: "Medium" },
    { q: "Which AWS service is specifically designed for serverless compute execution?", opts: ["EC2", "AWS Lambda", "S3", "EBS"], ans: 1, diff: "Easy" },
    { q: "What is the primary role of Docker containerization in modern microservices?", opts: ["Database replication", "Standardized application packaging with dependencies", "DNS Routing", "Hardware virtualization"], ans: 1, diff: "Medium" },
    { q: "In Kubernetes, which controller manages a replicated set of Pods ensuring exact counts?", opts: ["Ingress", "ReplicaSet", "ConfigMap", "Kubelet"], ans: 1, diff: "Medium" },
    { q: "What mechanism does CORS use to check permissions before non-simple requests?", opts: ["OPTIONS Preflight request", "GET verification", "JWT handshake", "TLS Certificate check"], ans: 0, diff: "Medium" }
  ];

  // Domain 4: AI & ML
  const aimlTemplates = [
    { q: "Which activation function helps mitigate the vanishing gradient problem in deep neural networks?", opts: ["Sigmoid", "ReLU", "Tanh", "Linear"], ans: 1, diff: "Medium" },
    { q: "What does ROC-AUC score measure in classification models?", opts: ["Model training speed", "Trade-off between True Positive Rate and False Positive Rate", "Memory consumption", "L2 Regularization strength"], ans: 1, diff: "Medium" },
    { q: "In Natural Language Processing, what mechanism is the core innovation of Transformer models?", opts: ["Recurrent Gating", "Self-Attention", "Convolution Filters", "Markov Chains"], ans: 1, diff: "Hard" },
    { q: "Which technique is used to prevent overfitting by penalizing large parameter weights?", opts: ["L1/L2 Regularization", "Increasing epoch count", "Removing validation sets", "Feature duplication"], ans: 0, diff: "Medium" },
    { q: "What type of learning uses rewards and penalties to guide an agent?", opts: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Self-supervised Learning"], ans: 2, diff: "Easy" }
  ];

  // Domain 5: Cyber Security & Networks
  const cyberSecTemplates = [
    { q: "Which protocol operates at the Transport layer to provide reliable, connection-oriented data transfer?", opts: ["UDP", "TCP", "IP", "ICMP"], ans: 1, diff: "Easy" },
    { q: "What cryptographic technique is used in HTTPS to ensure symmetric keys are securely exchanged?", opts: ["Diffie-Hellman / RSA Key Exchange", "MD5 Hashing", "Base64 Encoding", "AES Block Cipher"], ans: 0, diff: "Medium" },
    { q: "What type of attack involves injecting malicious SQL commands into input fields?", opts: ["XSS", "SQL Injection", "CSRF", "DDoS"], ans: 1, diff: "Easy" },
    { q: "What is the standard port for SSH (Secure Shell) connections?", opts: ["21", "22", "80", "443"], ans: 1, diff: "Easy" },
    { q: "Which hashing algorithm is considered cryptographically insecure today for passwords?", opts: ["bcrypt", "MD5", "argon2", "PBKDF2"], ans: 1, diff: "Easy" }
  ];

  // Domain 6: DB & SQL
  const dbSqlTemplates = [
    { q: "In relational databases, which normal form eliminates transitive dependencies?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2, diff: "Medium" },
    { q: "What does ACID represent in transaction management?", opts: ["Atomicity, Consistency, Isolation, Durability", "Authentication, Control, Integrity, Data", "Array, Cursor, Index, Definition", "Access, Cache, IO, Distribution"], ans: 0, diff: "Easy" },
    { q: "Which SQL clause is used to filter groups created by GROUP BY?", opts: ["WHERE", "HAVING", "ORDER BY", "FILTER"], ans: 1, diff: "Easy" },
    { q: "Which index structure is most widely used in relational database engines for range queries?", opts: ["Hash Index", "B+ Tree", "Skip List", "Binary Search Tree"], ans: 1, diff: "Medium" }
  ];

  // Domain 7: C++ Coding & Systems
  const cppCodingTemplates = [
    {
      q: "What is the output of the following C++ pointer code snippet?",
      code: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 20;\n    int *p = &a;\n    *p = *p + 5;\n    p = &b;\n    *p = *p * 2;\n    cout << a << \" \" << b;\n    return 0;\n}",
      opts: ["10 20", "15 40", "15 20", "10 40"],
      ans: 1,
      diff: "Medium"
    },
    {
      q: "In C++, which keyword prevents a virtual function from being overridden in a derived class?",
      code: "class Base {\npublic:\n    virtual void render() final;\n};",
      opts: ["static", "const", "final", "override"],
      ans: 2,
      diff: "Easy"
    },
    {
      q: "What does std::move do in modern C++11 and later?",
      code: "std::vector<int> v1 = {1, 2, 3};\nstd::vector<int> v2 = std::move(v1);",
      opts: ["Deep copies elements to v2", "Casts an lvalue to an rvalue reference allowing resource transfer", "Deletes v1 from memory", "Sorts v2 elements"],
      ans: 1,
      diff: "Hard"
    },
    {
      q: "What is the output of this C++ reference passing snippet?",
      code: "#include <iostream>\nusing namespace std;\nvoid solve(int &x, int y) {\n    x += y;\n    y = 50;\n}\nint main() {\n    int a = 5, b = 10;\n    solve(a, b);\n    cout << a << \" \" << b;\n}",
      opts: ["15 10", "15 50", "5 10", "5 50"],
      ans: 0,
      diff: "Medium"
    },
    {
      q: "Which smart pointer in C++ maintains an internal reference count?",
      code: "std::shared_ptr<int> p1 = std::make_shared<int>(42);",
      opts: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "std::auto_ptr"],
      ans: 1,
      diff: "Medium"
    }
  ];

  // Domain 8: Java Coding & Enterprise
  const javaCodingTemplates = [
    {
      q: "What will be printed by the following Java program?",
      code: "public class Main {\n    public static void main(String[] args) {\n        String s1 = \"SkillSetupIndia\";\n        String s2 = new String(\"SkillSetupIndia\");\n        System.out.println((s1 == s2) + \" \" + s1.equals(s2));\n    }\n}",
      opts: ["true true", "false true", "true false", "false false"],
      ans: 1,
      diff: "Medium"
    },
    {
      q: "What is the output of this Java Polymorphism program?",
      code: "class Parent {\n    void show() { System.out.print(\"P \"); }\n}\nclass Child extends Parent {\n    void show() { System.out.print(\"C \"); }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Parent obj = new Child();\n        obj.show();\n    }\n}",
      opts: ["P", "C", "P C", "Compilation Error"],
      ans: 1,
      diff: "Medium"
    },
    {
      q: "Which Java Collection class is synchronized and thread-safe by default?",
      code: "List<String> list = new Vector<>();",
      opts: ["ArrayList", "LinkedList", "Vector", "HashSet"],
      ans: 2,
      diff: "Easy"
    },
    {
      q: "In Java, what exception occurs when dividing an integer by zero?",
      code: "int res = 10 / 0;",
      opts: ["NullPointerException", "ArithmeticException", "IllegalArgumentException", "NumberFormatException"],
      ans: 1,
      diff: "Easy"
    },
    {
      q: "What does the volatile keyword guarantee in Java multi-threading?",
      code: "private volatile boolean flag = true;",
      opts: ["Mutual exclusion locking", "Visibility of changes across threads and instruction reordering constraints", "Automatic serialization", "Garbage collection exemption"],
      ans: 1,
      diff: "Hard"
    }
  ];

  const allCategoryBanks = [
    { domain: 'Quantitative & Logical Aptitude', templates: aptTemplates },
    { domain: 'DSA & Algorithms', templates: dsaTemplates },
    { domain: 'Web Development & Cloud', templates: webCloudTemplates },
    { domain: 'AI & Machine Learning', templates: aimlTemplates },
    { domain: 'Cyber Security & Networks', templates: cyberSecTemplates },
    { domain: 'Database & SQL Systems', templates: dbSqlTemplates },
    { domain: 'C++ & Systems Programming', templates: cppCodingTemplates },
    { domain: 'Java & Enterprise Architecture', templates: javaCodingTemplates }
  ];

  // Distribute 125 questions per domain to reach exactly 1000 questions (8 domains * 125 = 1000)
  allCategoryBanks.forEach(cat => {
    const needed = 125;
    for (let i = 0; i < needed; i++) {
      const base = cat.templates[i % cat.templates.length];
      const variantNum = Math.floor(i / cat.templates.length) + 1;
      
      let qText = base.q;
      let codeSnippet = base.code || null;
      let opts = [...base.opts];
      let ans = base.ans;

      if (variantNum > 1) {
        if (cat.domain.includes('C++') && base.code) {
          const valA = 10 * variantNum;
          const valB = 5 * variantNum;
          if (qText.includes("pointer code")) {
            codeSnippet = `#include <iostream>\nusing namespace std;\nint main() {\n    int a = ${valA}, b = ${valB};\n    int *p = &a;\n    *p = *p + 5;\n    p = &b;\n    *p = *p * 2;\n    cout << a << " " << b;\n    return 0;\n}`;
            opts = [`${valA} ${valB}`, `${valA + 5} ${valB * 2}`, `${valA + 5} ${valB}`, `${valA} ${valB * 2}`];
            ans = 1;
            qText = `What is the output of the following C++ pointer code snippet?`;
          }
        } else if (cat.domain.includes('Aptitude')) {
          if (qText.includes("train running")) {
            const speed = 72 + (variantNum * 18);
            const time = 10 + (variantNum * 2);
            const dist = (speed * 1000 / 3600) * time;
            qText = `A train running at a speed of ${speed} km/hr crosses a pole in ${time} seconds. What is the length of the train?`;
            opts = [`${dist} m`, `${dist + 50} m`, `${dist - 40} m`, `${dist + 100} m`];
            ans = 0;
          }
        }
      }

      questions.push({
        id: idCounter++,
        domain: cat.domain,
        type: codeSnippet ? 'coding' : 'mcq',
        question: qText,
        code_snippet: codeSnippet,
        options: JSON.stringify(opts),
        correct_idx: ans,
        difficulty: base.diff || 'Medium'
      });
    }
  });

  return questions;
}
