export const profile={
  "name": "Lassaad Boubarma",
  "email": "boubarmalassaad@gmail.com",
  "github": "https://github.com/LassadBoubarma",
  "linkedin": "https://www.linkedin.com/in/lassaad-boubarma-8099b8267/",
  "startDate": "January 2027",
  get availability(){ return `Seeking a final-year internship from ${this.startDate}`; }
};
export const projects=[
  {
    "id": "cloudops-ai",
    "title": "CloudOps AI",
    "type": "Cloud infrastructure",
    "category": "for-fun",
    "context": "Personal project · Cloud infrastructure",
    "fullTitle": "A local Kubernetes lab",
    "summary": "What happens when a container crashes under load?",
    "tags": [
      "Kubernetes",
      "FastAPI",
      "Prometheus",
      "Grafana",
      "Helm",
      "k6",
      "Ollama"
    ],
    "repo": "https://github.com/LassadBoubarma/cloudops-ai",
    "description": "I ran a FastAPI service on a single-node kind cluster. While 12 virtual users sent requests with k6, I forced one container to crash and watched how Kubernetes recovered.",
    "contribution": "I packaged the service with Helm, configured CPU-based autoscaling and built a Grafana dashboard. I also wrote a Python command-line tool that sends Prometheus metrics to a local model through Ollama for troubleshooting suggestions.",
    "flow": [
      "Apply load with k6",
      "Crash one container",
      "Check recovery"
    ],
    "features": [
      [
        "Scaling",
        "The autoscaler targets 65% average CPU utilisation, with a minimum of two replicas and a maximum of five."
      ],
      [
        "Monitoring",
        "Prometheus collects metrics every 15 seconds. Grafana shows CPU, throughput, p95 latency and restarts together."
      ],
      [
        "Testing",
        "pytest covers the health endpoint and request metrics. Mock responses test the diagnostic tool, including what happens when Prometheus returns no samples."
      ]
    ],
    "result": "During the three-minute run, the service scaled from two to five pods. The container became ready again after one restart. Of 16,591 requests, six failed. The client measured a 95th percentile response time of 149.71 ms.",
    "evidence": "/blob/2bc5035b82dc564ab0ff8076bd6ff8e6f245c861/README.md#local-test-results",
    "evidenceLabel": "Read the local run notes",
    "note": "These totals describe one local run. They don’t tell me which requests failed because of the crash.",
    "lesson": "The model suggested enabling autoscaling, even though it was already on. I added the active scaling limits and CPU target to the prompt. That gave the model context the metrics alone couldn’t provide."
  },
  {
    "id": "document-intelligence",
    "category": "university",
    "type": "AI / DOCUMENT TOOLS",
    "title": "Document Intelligence",
    "fullTitle": "Enterprise Document Intelligence Platform",
    "summary": "Search local documents by role and check each answer against the passages used.",
    "description": "I built a local prototype to answer questions across PDFs, Markdown and text files. A key constraint was keeping restricted passages out of the model’s input.",
    "tags": [
      "Python",
      "Streamlit",
      "RAG",
      "Ollama"
    ],
    "repo": "https://github.com/LassadBoubarma/enterprise-document-intelligence-platform",
    "context": "Document question answering",
    "features": [
      [
        "Find the relevant passages",
        "Combines semantic search and BM25 keyword retrieval, then applies a cross-encoder to rerank the evidence."
      ],
      [
        "See the source material",
        "Displays retrieved passages and their scores alongside the generated answer, so the source context stays visible."
      ],
      [
        "Evaluate retrieval",
        "Includes Hit@K and MRR evaluation, plus tests for document-role filtering, text chunking and metric calculations."
      ]
    ],
    "contribution": "I built the Streamlit upload interface, combined keyword and semantic search, and filtered passages by role before sending evidence to Qwen3 through Ollama. I also wrote an evaluation script to check where the expected document ranked.",
    "note": "The user chooses a role in the interface. This tests the filtering logic without authenticating the user.",
    "flow": [
      "Upload documents",
      "Retrieve & rerank",
      "Answer with sources"
    ]
  },
  {
    "id": "ooredoo-dashboard",
    "category": "professional",
    "type": "Software development internship",
    "title": "Ooredoo Dashboard",
    "fullTitle": "From workbook to report",
    "summary": "I built a dashboard to filter Excel data and export the results as a PDF.",
    "description": "At Ooredoo Tunisia, teams needed to narrow down a spreadsheet and share the relevant rows without sending the full workbook.",
    "tags": [
      "Java",
      "Spring Boot",
      "React",
      "Apache POI",
      "jsPDF"
    ],
    "repo": "https://github.com/LassadBoubarma/DashbordForOoredoo",
    "context": "Ooredoo Tunisia · Six weeks",
    "features": [
      [
        "Read the workbook",
        "Apache POI reads the first worksheet and uses its header row to name the columns."
      ],
      [
        "Filter by column",
        "Spring Boot returns the available filter values for an upload. React keeps selected filters in browser storage."
      ],
      [
        "Export the results",
        "The browser formats the filtered rows as a PDF table using jsPDF and AutoTable."
      ]
    ],
    "contribution": "I wrote the upload and filtering API in Java and built the React interface. The server reads the workbook with Apache POI and returns an upload ID so the browser can request filters for that dataset.",
    "flow": [
      "Upload Excel",
      "Search & filter",
      "Export PDF"
    ],
    "note": "The API reads the first worksheet and keeps uploads in memory. That makes the data temporary and limits the size of the files it can handle.",
    "lesson": "I kept spreadsheet parsing in the Java service and PDF creation in the browser. The React interface could then build the report directly from the rows the user had selected."
  },
  {
    "id": "workhive",
    "category": "university",
    "type": "WEB & MOBILE / SERVICE BOOKING",
    "title": "WorkHive",
    "fullTitle": "WorkHive Service Booking Platform",
    "summary": "A shared booking and messaging service for customers and providers on web and mobile.",
    "description": "A web and mobile service-booking platform where customers arrange services and communicate with providers through real-time messaging.",
    "tags": [
      "React",
      "React Native",
      "Firebase",
      "Tailwind CSS"
    ],
    "context": "Web and mobile application",
    "features": [
      [
        "Book services",
        "A booking workflow connects customers with service providers across web and mobile applications."
      ],
      [
        "Keep the conversation together",
        "Real-time messaging lets customers and providers communicate within the platform."
      ],
      [
        "Manage each role",
        "Role-based dashboards organise bookings, conversations and user management."
      ]
    ],
    "contribution": "I worked on booking and messaging features in React and React Native, connected them to Firebase and built dashboards for customers and providers.",
    "flow": [
      "Book a service",
      "Talk to the provider",
      "Manage bookings"
    ]
  },
  {
    "id": "study-notebook",
    "category": "for-fun",
    "type": "PERSONAL TOOL / LEARNING",
    "title": "Study Notebook",
    "fullTitle": "Personal Study Notebook",
    "summary": "A notebook that turns my Portuguese and Mandarin notes into revision quizzes.",
    "description": "A personal language-study notebook that brings notes, playlists, flashcard-style quizzes and media attachments into one place.",
    "tags": [
      "React",
      "JavaScript",
      "Supabase",
      "Tailwind CSS"
    ],
    "repo": "https://github.com/LassadBoubarma/notebook-webapp",
    "context": "Personal learning tool",
    "features": [
      [
        "Organise study material",
        "Create and edit notes, separate them by study language, and group them into playlists."
      ],
      [
        "Practise recall",
        "Review notes with flashcard-style quizzes that reveal the answer when you are ready."
      ],
      [
        "Keep more than text",
        "Attach and play audio or video. A separate plain-text notebook saves changes automatically."
      ]
    ],
    "contribution": "I built the React study interface and connected Supabase authentication, note storage and media uploads. The notebook includes dedicated Portuguese and Mandarin study spaces.",
    "flow": [
      "Capture notes",
      "Build a playlist",
      "Review & recall"
    ],
    "why": "I wanted to practise with the same audio, video and notes I collected while studying."
  },
  {
    "id": "exploration-of-tunis",
    "category": "for-fun",
    "type": "PERSONAL TOOL / EXPLORATION",
    "title": "Exploration of Tunis",
    "fullTitle": "Keeping track of visits",
    "summary": "A personal record of places I’ve visited in Tunisia and which ones I’d return to.",
    "description": "When planning another trip, I want to remember how I felt about the places I visited last time.",
    "tags": [
      "Personal project",
      "Place tracking"
    ],
    "context": "Built for personal use",
    "features": [
      [
        "Remember visits",
        "Keep a record of places already visited in Tunisia."
      ],
      [
        "Record personal ratings",
        "Capture how worthwhile each experience felt, instead of relying on memory."
      ],
      [
        "Explore with context",
        "Use past experiences to help decide where to return and what to try next."
      ]
    ],
    "contribution": "I built a simple tracker that pairs each place with my own rating. I use those ratings to decide where to go back.",
    "flow": [
      "Visit a place",
      "Record a rating",
      "Plan what is next"
    ]
  },
  {
    "id": "orange-vr-museum",
    "category": "professional",
    "type": "UNITY / VIRTUAL EXPERIENCE",
    "title": "Orange VR Museum",
    "fullTitle": "A walk through the collection",
    "summary": "A Unity museum where visitors can explore Orange projects in 3D.",
    "description": "I used a virtual gallery to present Orange initiatives. Visitors move between exhibits and choose which projects to explore.",
    "tags": [
      "Unity",
      "3D",
      "Virtual reality"
    ],
    "context": "Interactive project showcase",
    "features": [
      [
        "Space",
        "The Unity scene acts as a gallery."
      ],
      [
        "Exhibits",
        "Each exhibit presents information about an Orange project."
      ],
      [
        "Navigation",
        "Visitors choose their own route through the collection."
      ]
    ],
    "contribution": "I developed the Unity museum environment and structured the project content into an interactive showcase.",
    "flow": [
      "Enter the museum",
      "Explore the projects",
      "Discover the initiatives"
    ]
  },
  {
    "id": "librarian-rag",
    "title": "LibrarianRAG",
    "type": "Information retrieval",
    "summary": "Is a better match in the Python docs worth a longer wait?",
    "description": "A university project that answers Python questions with a passage from the documentation. The server looks up the cited text in the index so readers can check the answer against the original wording.",
    "tags": [
      "Python",
      "BM25",
      "Ollama",
      "MiniLM"
    ],
    "repo": "https://github.com/LassadBoubarma/LibrarianRAG",
    "contribution": "I built the initial Python search and evaluation tools for our team. I compared four retrieval methods and checked whether cached answers matched fresh responses.",
    "features": [
      [
        "Search",
        "BM25 matches terms such as function names. MiniLM finds passages with similar meanings."
      ],
      [
        "Rerank",
        "A cross-encoder scores each candidate alongside the question. Qwen 2.5 reads the top five passages."
      ],
      [
        "Check answers",
        "Separate checks cover citation support, repeated questions and ten questions outside the documentation."
      ]
    ],
    "flow": [
      "Ask a Python question",
      "Retrieve documentation",
      "Read answer & source"
    ],
    "category": "university",
    "fullTitle": "Finding the right passage",
    "context": "University · AI Engineering",
    "result": "I checked whether the expected passage appeared in the first five results (Recall@5). Hybrid search succeeded on 86 of 102 questions. With reranking, that rose to 93. I also recorded the time within which 95% of searches finished (p95).",
    "note": "These local CPU timings cover search only. Finding the right passage doesn’t guarantee a correct answer.",
    "evidence": "/blob/745fe2be440e06fae1c0049fb6def8eeebbb1ff9/eval/results/ablation.json",
    "evidenceLabel": "Inspect the per-question results",
    "lesson": "The extra ranking step meant seven more questions had a relevant passage in the top five, but p95 search time grew by about 768 ms. For an interactive tool, I’d measure that delay alongside retrieval quality before choosing a default."
  },
  {
    "id": "sql-explanation-grader",
    "title": "SQL Explanation Grader",
    "type": "AI / SQL LEARNING",
    "summary": "A team experiment using one model to explain SQL queries and another to grade the explanations.",
    "description": "A university team project that generates plain-language explanations of SQLite SELECT queries and grades them against a labelling guide.",
    "tags": [
      "Python",
      "SQLite",
      "Ollama"
    ],
    "repo": "https://github.com/LassadBoubarma/sql-explanation-grader",
    "contribution": "I worked on this project as part of a team. We used a shared marking guide so we could inspect the reasons behind each score.",
    "features": [
      [
        "Explain SELECT queries",
        "Uses a local model to generate a plain-language explanation."
      ],
      [
        "Grade with feedback",
        "A second model returns a binary score and a reason against the rubric."
      ],
      [
        "Inspect evaluation runs",
        "Records latency and token counts, supports resumed runs and exports PDF reports."
      ]
    ],
    "flow": [
      "Select a query",
      "Generate an explanation",
      "Grade & review"
    ],
    "category": "university",
    "fullTitle": "SQL Explanation Grader",
    "context": "University · AI Engineering",
    "result": "The baseline grader accepted 36 of 116 test explanations. That measures its acceptance rate. Assessing the grader itself would require comparing its decisions with human judgements.",
    "evidence": "/blob/0cf1140db98d111fbaa7efd256bc46ac1478ec67/results/full_test.jsonl",
    "evidenceLabel": "Review the baseline decisions"
  },
  {
    "id": "medical-model-benchmark",
    "title": "Medical Abbreviation Benchmark",
    "type": "AI / MODEL EVALUATION",
    "summary": "How often could three local models interpret an abbreviation in context?",
    "description": "A university team benchmark comparing three Qwen 2.5 models on 50 medical-abbreviation questions with synthetic contexts.",
    "tags": [
      "Python",
      "Ollama",
      "Evaluation"
    ],
    "repo": "https://github.com/LassadBoubarma/Project0",
    "contribution": "I contributed code, prepared half the labels, reviewed all 60 labels, and worked on the report and postmortem.",
    "features": [
      [
        "Controlled comparison",
        "Runs the same prompt and settings across three local model sizes."
      ],
      [
        "Measure trade-offs",
        "Tracks exact-match accuracy, response time and estimated costs."
      ],
      [
        "Review the evidence",
        "Keeps raw results, label reviews and reports for inspection."
      ]
    ],
    "flow": [
      "Prepare labelled questions",
      "Compare models",
      "Review the trade-offs"
    ],
    "category": "university",
    "fullTitle": "Medical Abbreviation Benchmark",
    "context": "University · AI Engineering",
    "result": "On the 50 test questions, Qwen 2.5 7B scored highest at 29 correct (58%). The 3B model scored 24 and the 1.5B model scored 15.",
    "note": "The 7B run had 17 parsing errors. The score reflects both the answers and whether the evaluation script could read them.",
    "evidence": "/blob/10b5f411c0c2e205889f9a59900e1b1bf2d8de7d/results/summary.csv",
    "evidenceLabel": "Compare the recorded runs"
  },
  {
    "id": "operator",
    "title": "The Operator",
    "type": "TEAM PROJECT / TESTING",
    "summary": "Triage support tickets with explicit human approval before changes.",
    "description": "A university support-triage agent that reviews tickets, customer history and policies in an isolated SQLite sandbox.",
    "tags": [
      "Python",
      "pytest",
      "SQLite",
      "Ollama"
    ],
    "repo": "https://github.com/RamiRlahi/Operator",
    "contribution": "My main contributions were testing and technical documentation. The agent, dashboard and approval workflow were a team effort.",
    "features": [
      [
        "Review ticket context",
        "Reads support tickets, customer history and knowledge-base policies."
      ],
      [
        "Keep a human checkpoint",
        "Requests approval before committing state-changing actions."
      ],
      [
        "Bound execution",
        "Uses step limits, cycle detection and idempotent writes in a sandbox."
      ]
    ],
    "flow": [
      "Inspect a ticket",
      "Propose an action",
      "Approve sandbox changes"
    ],
    "category": "university",
    "fullTitle": "The Operator",
    "context": "University · AI Engineering",
    "evidence": "/blob/bcf521e4b1765b3b8620f182d4bf4a301ce86076/README.md",
    "evidenceLabel": "Read the team’s test results",
    "result": "The team’s scripted evaluation passed all 35 scenarios, including seven prompt-injection cases. In a separate four-scenario check, Qwen 2.5 3B followed the required tool sequence in only one case.",
    "note": "Scripted tests check the workflow. The small live-model sample shows why passing those tests alone can’t establish reliability."
  },
  {
    "id": "mariomind",
    "title": "MarioMind",
    "category": "university",
    "type": "REINFORCEMENT LEARNING",
    "summary": "Can memory and curiosity help an agent learn to play Super Mario Bros.?",
    "tags": [
      "PyTorch",
      "PPO",
      "Transformers"
    ],
    "context": "CS495 Deep Learning · Autumn 2026",
    "fullTitle": "Learning to play Super Mario Bros.",
    "description": "Our team explored how an agent can learn from the screen and the rewards it earns as it plays. We designed a PPO agent that uses recent frames to understand movement and a curiosity bonus to encourage exploration.",
    "contribution": "I worked on this as part of a team. Together we collected gameplay data, prepared frames for training and set aside unseen levels to test how well the agent could adapt.",
    "flow": [
      "Collect gameplay",
      "Process frames",
      "Evaluate on new levels"
    ],
    "features": [
      [
        "Vision",
        "A convolutional network extracts visual features from each frame."
      ],
      [
        "Memory",
        "A transformer uses recent frames to track changes over time."
      ],
      [
        "Curiosity",
        "The agent earns an extra reward when an action has an unexpected outcome."
      ]
    ],
    "note": "The aim was to test whether the agent could transfer what it learnt to new levels. The design alone doesn’t show whether curiosity improved its performance."
  }
];
