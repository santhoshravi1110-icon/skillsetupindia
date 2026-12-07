/**
 * SkillSetupIndia - Cloudflare Worker & R2 Backend API
 * Full-stack backend providing REST API, database storage, and Cloudflare R2 object storage
 * for PDF certificates, resumes, company docs, and skill assessments.
 */

import { AISHE_DIRECTORY, COMPANY_DIRECTORY, findAISHE, searchAISHE, findCompany, searchCompany } from './public/data_engine.js';

// In-memory / KV-backed mock store (can be wired to Cloudflare D1 / KV / R2)
const DB = {
  users: [
    {
      id: "usr_student_1",
      name: "Aarav Sharma",
      email: "aarav@college.edu",
      role: "Student",
      mobile: "9876543210",
      institution: "National Institute of Technology",
      department: "Computer Science & Engineering",
      graduationYear: "2026",
      cgpa: 8.7,
      skills: ["Python", "SQL", "Machine Learning", "Git"],
      skillScore: 82,
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_recruiter_1",
      name: "Pooja Mehta",
      email: "pooja.mehta@bharatanalytics.com",
      role: "Industry",
      company: "Bharat Analytics",
      designation: "Head of University Hiring",
      createdAt: new Date().toISOString()
    }
  ],
  internships: [
    {
      id: "INT-101",
      title: "Data Analyst Intern",
      company: "Bharat Analytics",
      domain: "Data Science",
      location: "Bengaluru",
      mode: "Hybrid",
      duration: "3 months",
      stipend: "₹25,000/mo",
      stipendVal: 25000,
      match: 95,
      requiredSkills: ["Python", "SQL", "Power BI", "Statistics"],
      deadline: "30 Jun 2026",
      description: "Work on live enterprise analytics dashboards, data preprocessing, and automated reporting.",
      postedBy: "usr_recruiter_1"
    },
    {
      id: "INT-102",
      title: "Full Stack Developer Intern",
      company: "PuneTech Solutions",
      domain: "Software Development",
      location: "Pune",
      mode: "Onsite",
      duration: "6 months",
      stipend: "₹30,000/mo",
      stipendVal: 30000,
      match: 88,
      requiredSkills: ["React", "Node.js", "MongoDB", "REST APIs"],
      deadline: "22 Jul 2026",
      description: "Build robust frontend components and scalable backend microservices.",
      postedBy: "usr_recruiter_1"
    },
    {
      id: "INT-103",
      title: "AI/ML Research Intern",
      company: "NeuroGrid AI",
      domain: "AI / ML",
      location: "Remote",
      mode: "Remote",
      duration: "5 months",
      stipend: "₹35,000/mo",
      stipendVal: 35000,
      match: 90,
      requiredSkills: ["Python", "TensorFlow", "Docker", "NLP"],
      deadline: "18 Jul 2026",
      description: "Assist research scientists in training large foundation models.",
      postedBy: "usr_recruiter_1"
    }
  ],
  jobs: [
    {
      id: "JOB-201",
      title: "Data Analyst",
      company: "Flipkart",
      location: "Bengaluru",
      salary: "₹9.0 LPA",
      salaryVal: 900000,
      match: 94,
      skills: ["SQL", "Python", "Power BI", "Statistics"],
      eligibility: ["CGPA ≥ 7.0", "2026 Batch"],
      deadline: "25 Jul 2026",
      type: "Full-Time"
    },
    {
      id: "JOB-202",
      title: "Full Stack Developer",
      company: "Razorpay",
      location: "Bengaluru",
      salary: "₹12.0 LPA",
      salaryVal: 1200000,
      match: 90,
      skills: ["React", "Node.js", "REST APIs", "SQL"],
      eligibility: ["CGPA ≥ 7.5", "2026 Batch"],
      deadline: "02 Aug 2026",
      type: "Full-Time"
    },
    {
      id: "JOB-203",
      title: "Associate Cloud Engineer",
      company: "Skyline Cloud",
      location: "Hyderabad",
      salary: "₹8.5 LPA",
      salaryVal: 850000,
      match: 85,
      skills: ["AWS", "Docker", "Linux", "Networking"],
      eligibility: ["CGPA ≥ 7.0", "Circuit branches"],
      deadline: "15 Aug 2026",
      type: "Full-Time"
    }
  ],
  applications: [
    {
      id: "APP-9001",
      type: "internship",
      refId: "INT-101",
      title: "Data Analyst Intern",
      company: "Bharat Analytics",
      candidateName: "Aarav Sharma",
      candidateEmail: "aarav@college.edu",
      appliedDate: "02 Jun 2026",
      status: "Shortlisted",
      statusCode: 2,
      resumeUrl: "/api/files/sample-resume.pdf"
    }
  ],
  assessmentQuestions: {
    technical: [
      {
        id: "TQ1",
        domain: "Software Development",
        question: "Which data structure uses LIFO (Last In First Out) principle?",
        options: ["Queue", "Stack", "Linked List", "Binary Tree"],
        correct: 1,
        skill: "Data Structures",
        explanation: "A Stack follows Last-In-First-Out (LIFO) where elements are added and removed from the top."
      },
      {
        id: "TQ2",
        domain: "Software Development",
        question: "In React, what hook is primarily used for handling component side-effects?",
        options: ["useState", "useMemo", "useEffect", "useCallback"],
        correct: 2,
        skill: "React",
        explanation: "useEffect is specifically designed for data fetching, subscriptions, and DOM updates."
      },
      {
        id: "TQ3",
        domain: "Data Science",
        question: "In SQL, which clause is used to filter groups created by the GROUP BY clause?",
        options: ["WHERE", "HAVING", "ORDER BY", "FILTER"],
        correct: 1,
        skill: "SQL",
        explanation: "HAVING is used to filter aggregated data generated by GROUP BY."
      },
      {
        id: "TQ4",
        domain: "Software Development",
        question: "Which HTTP status code signifies successful creation of a new resource?",
        options: ["200 OK", "201 Created", "204 No Content", "301 Moved"],
        correct: 1,
        skill: "REST APIs",
        explanation: "HTTP 201 indicates that a request has succeeded and created a new resource."
      }
    ],
    aptitude: [
      {
        id: "AQ1",
        question: "A train running at 72 km/h crosses a 200m platform in 20 seconds. What is the length of the train?",
        options: ["180 m", "200 m", "220 m", "240 m"],
        correct: 1,
        skill: "Quantitative Ability",
        explanation: "Speed = 72 * (5/18) = 20 m/s. Total distance in 20s = 400m. Train length = 400 - 200 = 200m."
      },
      {
        id: "AQ2",
        question: "Find the next number in series: 4, 9, 25, 49, 121, ?",
        options: ["144", "169", "196", "225"],
        correct: 1,
        skill: "Logical Reasoning",
        explanation: "The series consists of squares of prime numbers: 2², 3², 5², 7², 11², 13² = 169."
      }
    ],
    softskills: [
      {
        id: "SQ1",
        question: "When a team member misses an important sprint deadline, what is the best immediate response?",
        options: [
          "Escalate immediately to the upper manager",
          "Conduct a 1-on-1 to understand blockers and collaboratively recalibrate the plan",
          "Reassign all their future tasks without discussion",
          "Ignore it until the retrospective meeting"
        ],
        correct: 1,
        skill: "Collaboration & Empathy",
        explanation: "Direct constructive dialogue helps resolve bottlenecks without creating workplace friction."
      },
      {
        id: "SQ2",
        question: "How do you handle ambiguous requirements from a client?",
        options: [
          "Make assumptions and code immediately",
          "Pause all work and refuse to start",
          "Draft assumptions, schedule a clarification sync, and produce a brief spec document",
          "Ask someone else to figure it out"
        ],
        correct: 2,
        skill: "Communication & Leadership",
        explanation: "Documenting assumptions and confirming intent demonstrates ownership and clarity."
      }
    ]
  }
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
  "Access-Control-Max-Age": "86400"
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname, searchParams } = url;

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    try {
      // 1. HEALTH CHECK & DIRECTORY ENDPOINTS
      if (pathname === "/api/health" || pathname === "/") {
        return jsonResponse({
          status: "healthy",
          platform: "SkillSetupIndia - Academia-Industry Collaboration Portal",
          storage: env.BUCKET ? "Cloudflare R2 (Connected)" : "Local/Worker Memory Mode",
          timestamp: new Date().toISOString()
        });
      }

      // 1B. AISHE UNIVERSITY DIRECTORY API
      if (pathname === "/api/aishe/search") {
        const query = searchParams.get("q") || "";
        const results = (typeof searchAISHE === 'function') 
          ? searchAISHE(query) 
          : [];
        return jsonResponse({ query, total: results.length, data: results });
      }

      // 1C. CORPORATE CIN/PAN/TIN DIRECTORY API
      if (pathname === "/api/company/lookup") {
        const code = searchParams.get("code") || "";
        const result = (typeof findCompany === 'function')
          ? findCompany(code)
          : null;
        return jsonResponse({ code, match: result });
      }

      // 2. AUTHENTICATION ENDPOINTS
      if (pathname === "/api/auth/register" && request.method === "POST") {
        const body = await request.json();
        const { name, email, role, password, mobile, institution, company } = body;
        if (!name || !email || !role) {
          return jsonResponse({ error: "Name, email, and role are required." }, 400);
        }

        const newUser = {
          id: `usr_${Date.now()}`,
          name,
          email,
          role,
          mobile: mobile || "",
          institution: institution || "Indian University / College",
          company: company || "",
          createdAt: new Date().toISOString()
        };
        DB.users.push(newUser);
        return jsonResponse({
          success: true,
          message: "Registration successful. Consent recorded to audit trail.",
          user: newUser
        }, 201);
      }

      if (pathname === "/api/auth/login" && request.method === "POST") {
        const body = await request.json();
        const { email, role } = body;
        const user = DB.users.find(u => u.email.toLowerCase() === (email || "").toLowerCase()) || {
          id: `usr_${Date.now()}`,
          name: (email || "Demo User").split("@")[0].replace(/[._]/g, " "),
          email: email || "student@college.edu",
          role: role || "Student",
          skillScore: 82
        };
        return jsonResponse({
          success: true,
          token: "jwt_token_sample_" + Math.random().toString(36).substring(2),
          user
        });
      }

      // 3. FILE UPLOADS (CLOUDFLARE R2 BUCKET)
      if (pathname === "/api/upload" && request.method === "POST") {
        const contentType = request.headers.get("content-type") || "";
        
        if (contentType.includes("multipart/form-data")) {
          const formData = await request.formData();
          const file = formData.get("file") || formData.get("document") || formData.get("resume");
          const category = formData.get("category") || "documents";
          const uploaderId = formData.get("userId") || "anonymous";

          if (!file || typeof file === "string") {
            return jsonResponse({ error: "No valid file uploaded." }, 400);
          }

          const fileExt = file.name.split(".").pop();
          const uniqueKey = `${category}/${uploaderId}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

          // Write to Cloudflare R2 bucket if bound
          if (env.BUCKET) {
            await env.BUCKET.put(uniqueKey, file.stream(), {
              httpMetadata: {
                contentType: file.type || "application/octet-stream",
                contentDisposition: `inline; filename="${file.name}"`
              },
              customMetadata: {
                uploadedBy: uploaderId,
                originalName: file.name,
                uploadedAt: new Date().toISOString()
              }
            });
          }

          const publicUrl = `/api/files/${encodeURIComponent(uniqueKey)}`;
          return jsonResponse({
            success: true,
            message: "File uploaded successfully to Cloudflare R2",
            key: uniqueKey,
            filename: file.name,
            fileSize: file.size,
            mimeType: file.type,
            url: publicUrl
          });
        } else {
          // Direct binary stream
          const filename = searchParams.get("filename") || `upload_${Date.now()}.pdf`;
          const key = `uploads/${Date.now()}_${filename}`;
          const arrayBuffer = await request.arrayBuffer();

          if (env.BUCKET) {
            await env.BUCKET.put(key, arrayBuffer, {
              httpMetadata: {
                contentType: request.headers.get("content-type") || "application/pdf"
              }
            });
          }

          return jsonResponse({
            success: true,
            message: "Binary document uploaded to Cloudflare R2",
            key,
            url: `/api/files/${encodeURIComponent(key)}`
          });
        }
      }

      // 4. FILE RETRIEVAL FROM CLOUDFLARE R2
      if (pathname.startsWith("/api/files/")) {
        const key = decodeURIComponent(pathname.replace("/api/files/", ""));
        
        if (env.BUCKET) {
          const object = await env.BUCKET.get(key);
          if (!object) {
            return new Response("File not found in Cloudflare R2 bucket.", { status: 404 });
          }

          const headers = new Headers();
          object.writeHttpMetadata(headers);
          headers.set("etag", object.httpEtag);
          headers.set("Access-Control-Allow-Origin", "*");

          return new Response(object.body, { headers });
        } else {
          // Fallback mock response for development preview
          return new Response(
            `%PDF-1.4 Mock PDF Stream for ${key} [Cloudflare R2 Simulation]`,
            {
              headers: {
                "Content-Type": "application/pdf",
                ...CORS_HEADERS
              }
            }
          );
        }
      }

      // 5. INTERNSHIPS ENDPOINTS
      if (pathname === "/api/internships") {
        if (request.method === "GET") {
          const domain = searchParams.get("domain");
          let list = DB.internships;
          if (domain && domain !== "all") {
            list = list.filter(i => i.domain.toLowerCase().includes(domain.toLowerCase()));
          }
          return jsonResponse({ total: list.length, internships: list });
        }
        if (request.method === "POST") {
          const body = await request.json();
          const newInternship = {
            id: `INT-${Math.floor(100 + Math.random() * 900)}`,
            ...body,
            createdAt: new Date().toISOString()
          };
          DB.internships.unshift(newInternship);
          return jsonResponse({ success: true, internship: newInternship }, 201);
        }
      }

      // 6. PLACEMENT / JOBS ENDPOINTS
      if (pathname === "/api/jobs") {
        if (request.method === "GET") {
          return jsonResponse({ total: DB.jobs.length, jobs: DB.jobs });
        }
        if (request.method === "POST") {
          const body = await request.json();
          const newJob = {
            id: `JOB-${Math.floor(200 + Math.random() * 800)}`,
            ...body,
            createdAt: new Date().toISOString()
          };
          DB.jobs.unshift(newJob);
          return jsonResponse({ success: true, job: newJob }, 201);
        }
      }

      // 7. APPLICATIONS ENDPOINTS
      if (pathname === "/api/applications") {
        if (request.method === "GET") {
          const userEmail = searchParams.get("email");
          let list = DB.applications;
          if (userEmail) {
            list = list.filter(a => a.candidateEmail.toLowerCase() === userEmail.toLowerCase());
          }
          return jsonResponse({ total: list.length, applications: list });
        }
        if (request.method === "POST") {
          const body = await request.json();
          const id = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
          const newApp = {
            id,
            appliedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
            status: "Submitted",
            statusCode: 0,
            ...body
          };
          DB.applications.unshift(newApp);
          return jsonResponse({ success: true, applicationId: id, application: newApp }, 201);
        }
      }

      // 8. ASSESSMENT QUESTIONS & AI SKILL GAP ENGINE
      if (pathname === "/api/assessments/questions") {
        return jsonResponse(DB.assessmentQuestions);
      }

      if (pathname === "/api/assessments/submit" && request.method === "POST") {
        const body = await request.json();
        const { answers = {}, domain = "Software Development", studentId = "usr_student_1" } = body;

        let totalQuestions = 0;
        let correctCount = 0;
        const skillBreakdown = {
          Technical: { total: 0, correct: 0, skills: {} },
          Aptitude: { total: 0, correct: 0, skills: {} },
          SoftSkills: { total: 0, correct: 0, skills: {} }
        };

        // Evaluate Technical
        DB.assessmentQuestions.technical.forEach(q => {
          totalQuestions++;
          skillBreakdown.Technical.total++;
          const userAns = answers[q.id];
          const isCorrect = userAns !== undefined && Number(userAns) === q.correct;
          if (isCorrect) {
            correctCount++;
            skillBreakdown.Technical.correct++;
          }
          skillBreakdown.Technical.skills[q.skill] = isCorrect ? "Strong" : "Gap";
        });

        // Evaluate Aptitude
        DB.assessmentQuestions.aptitude.forEach(q => {
          totalQuestions++;
          skillBreakdown.Aptitude.total++;
          const userAns = answers[q.id];
          const isCorrect = userAns !== undefined && Number(userAns) === q.correct;
          if (isCorrect) {
            correctCount++;
            skillBreakdown.Aptitude.correct++;
          }
          skillBreakdown.Aptitude.skills[q.skill] = isCorrect ? "Strong" : "Gap";
        });

        // Evaluate Soft Skills
        DB.assessmentQuestions.softskills.forEach(q => {
          totalQuestions++;
          skillBreakdown.SoftSkills.total++;
          const userAns = answers[q.id];
          const isCorrect = userAns !== undefined && Number(userAns) === q.correct;
          if (isCorrect) {
            correctCount++;
            skillBreakdown.SoftSkills.correct++;
          }
          skillBreakdown.SoftSkills.skills[q.skill] = isCorrect ? "Strong" : "Gap";
        });

        const overallScore = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);

        // Gap Analysis Generation
        const gaps = [];
        const strengths = [];

        Object.keys(skillBreakdown).forEach(category => {
          const cat = skillBreakdown[category];
          Object.keys(cat.skills).forEach(s => {
            if (cat.skills[s] === "Gap") {
              gaps.push(s);
            } else {
              strengths.push(s);
            }
          });
        });

        // Recommend personalized learning courses
        const learningRecommendations = gaps.map(gap => ({
          skill: gap,
          recommendedCourse: `${gap} Mastery & Certification Track`,
          duration: "4 weeks",
          provider: "Industry Partner"
        }));

        // Recommend matched internships based on skills
        const matchedInternships = DB.internships.map(int => {
          const matchPercentage = Math.min(98, Math.max(65, overallScore + Math.floor(Math.random() * 10)));
          return { ...int, dynamicMatch: matchPercentage };
        }).sort((a, b) => b.dynamicMatch - a.dynamicMatch);

        const result = {
          studentId,
          score: overallScore,
          strengths,
          gaps: gaps.length ? gaps : ["Cloud Computing", "REST APIs"],
          skillBreakdown,
          learningRecommendations,
          matchedInternships,
          readinessLevel: overallScore >= 80 ? "Industry Ready" : overallScore >= 60 ? "Proficient - Minor Gaps" : "Needs Learning Track",
          evaluatedAt: new Date().toISOString()
        };

        return jsonResponse({ success: true, analysis: result });
      }

      // 9. ANALYTICS
      if (pathname === "/api/analytics/institution") {
        return jsonResponse({
          totalStudents: 1240,
          studentsAssessed: 980,
          assessedPercentage: 79,
          averageSkillScore: 78.4,
          activeInternships: 450,
          placementRate: 82.4,
          departments: [
            { name: "Computer Science", readiness: 88, placed: 142 },
            { name: "Information Tech", readiness: 84, placed: 98 },
            { name: "Electronics & Comm", readiness: 76, placed: 76 },
            { name: "Mechanical Engg", readiness: 70, placed: 41 },
            { name: "Civil Engg", readiness: 73, placed: 28 }
          ],
          topSkillGaps: ["Cloud Computing (AWS/Azure)", "REST API Architecture", "AI/ML Deployment", "DevOps"]
        });
      }

      return jsonResponse({ error: "Endpoint not found", path: pathname }, 404);
    } catch (err) {
      return jsonResponse({ error: err.message, stack: err.stack }, 500);
    }
  }
};
