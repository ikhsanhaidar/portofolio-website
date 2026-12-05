// Edit document copy here. Layout lives in build.mjs and print.css.
export default {
  "meta": {
    "title": "Mohamad Ikhsan Haidar | AI Engineering Portfolio",
    "edition": "SEPTEMBER 2026",
    "reviewed": "18 September 2026",
    "filename": "Mohamad_Ikhsan_Haidar_AI_Portfolio.pdf"
  },
  "profile": {
    "name": "Mohamad Ikhsan Haidar",
    "positioning": "Aspiring AI Engineer | Machine Learning & Applied AI",
    "introduction": "I build machine learning applications with a focus on inspectable outputs, evaluation, and human review. My projects span local AI workflows, document-grounded assistants, and computer vision.",
    "education": "Informatics Engineering, Universitas Bina Insani",
    "graduation": "Expected graduation: October 2027",
    "gpa": "3.89 / 4.00",
    "program": "ASAH 2026 by Dicoding — Next-Gen AI Engineer",
    "programStatus": "Ongoing learning program",
    "location": "Bekasi, Indonesia",
    "availability": "Available to start immediately. Open to internships, part-time/freelance work, and collaboration.",
    "arrangements": "Bekasi, Jakarta, and surrounding areas · Remote, hybrid, or on-site.",
    "email": "mhmmdikhsan09@gmail.com",
    "linkedin": "https://www.linkedin.com/in/mohamad-ikhsan-haidar/",
    "github": "https://github.com/ikhsanhaidar",
    "medium": "https://medium.com/@mhmmdikhsan09",
    "website": "https://ikhsanhaidar.mhmmdikhhsan09.workers.dev",
    "selected": [
      {
        "name": "SupportOps AI",
        "category": "APPLIED AI + BACKEND",
        "text": "Ticket triage and policy-grounded drafting, with administrator approval controlling sensitive order cancellations.",
        "page": "02–03"
      },
      {
        "name": "HR Policy RAG Assistant",
        "category": "RETRIEVAL + LANGUAGE",
        "text": "Policy answers with traceable sources and deterministic rejection when retrieval finds no usable context.",
        "page": "04"
      },
      {
        "name": "AgriScan AI",
        "category": "COMPUTER VISION + RULES",
        "text": "Corn-leaf classification with environmental rules and visible confidence adjustments in an academic team project.",
        "page": "05"
      }
    ]
  },
  "support": {
    "title": "SupportOps AI",
    "subtitle": "Assist the response. Control the action.",
    "scope": "Local learning prototype · Synthetic Indonesian-language support data",
    "problem": "A support agent needs to understand a ticket, find the applicable policy, and prepare a useful response. Cancelling an order also requires authorization, current order state, and a record of what changed.",
    "contribution": "I connected the React/TypeScript interface, FastAPI services, AI components, and cancellation workflow, with synthetic demo data, workflow tests, and separate AI evaluations. The implementation is a portfolio prototype.",
    "stack": "React / TypeScript · FastAPI · SQLAlchemy / SQLite · scikit-learn · Ollama · Docker",
    "screenshot": "supportops.jpg",
    "caption": "Actual application entry screen, showing the customer, agent, and admin demo roles. Original Indonesian-language interface; synthetic accounts.",
    "architectureTitle": "Two paths, one authorization boundary",
    "architectureCaption": "AI output helps an agent prepare a response. It does not approve or execute order cancellation. Backend checks remain authoritative.",
    "repo": "https://github.com/ikhsanhaidar/supportops-ai",
    "auditUrl": "https://github.com/ikhsanhaidar/supportops-ai/blob/main/docs/final-audit.md",
    "evidence": "Evidence: final audit dated 16 September 2026 · Local revision 672ad34",
    "evaluation": [
      {
        "layer": "Application behavior",
        "result": "17 backend tests; 1 frontend test; 1 browser E2E scenario passed.",
        "context": "The same 17 backend tests passed on host and container; counted once. E2E covers the customer → agent → admin flow and access restrictions."
      },
      {
        "layer": "Ticket classifier",
        "result": "Macro-F1 0.5675 · Accuracy 58.33% · Manual review 7/12.",
        "context": "Frozen Logistic Regression model; one-time holdout v2 with 12 synthetic examples, two per class. No tuning after opening the holdout."
      },
      {
        "layer": "Policy retrieval",
        "result": "Recall@1 = Recall@3 = 1.0 on 4 answerable cases.",
        "context": "Seven synthetic retrieval cases in total. This is source retrieval performance, not classifier accuracy or overall answer quality."
      },
      {
        "layer": "LLM generation",
        "result": "9/9 responses used real Ollama inference; no fallback responses included.",
        "context": "Four development and five holdout cases. One duplicate-payment answer was incomplete and mildly imprecise. Nine generations is not a 100% quality score."
      }
    ],
    "decisions": [
      {
        "title": "Lightweight retrieval, explicit trade-off",
        "text": "Word/character TF-IDF keeps local startup deterministic without downloading an embedding model. The small index can be searched in memory; unfamiliar paraphrases and code-switching remain weaknesses."
      },
      {
        "title": "Approval binds to the intended action",
        "text": "Approval records a parameter hash and order version. Execution rechecks authorization and state, then updates the order and audit log in one transaction. The guarantee is at-most-once for internal SQLite effects."
      }
    ],
    "challengeTitle": "A documented failure, not a hidden success",
    "challenge": "The duplicate-payment draft omitted an explicit escalation step and the restriction on direct refunds. The audit separates incompleteness from unsupported claims. This result supports keeping human review in the workflow.",
    "limitation": "Small synthetic datasets, a 58.33% classifier review rate, one browser E2E flow, and simulated store operations limit the evidence. A larger untouched evaluation set and external-service recovery testing are the next steps."
  },
  "hr": {
    "title": "HR Policy RAG Assistant",
    "subtitle": "Answers that lead back to their source.",
    "scope": "Local RAG application · Three synthetic HR policy documents",
    "problem": "Policy answers need supporting evidence. This local application connects document search to Indonesian-language responses through FastAPI and Streamlit, using synthetic HR policies.",
    "contribution": "I implemented Markdown ingestion, source metadata, API/UI integration, and separate retrieval and RAG evaluations. The workflow connects EmbeddingGemma, Qdrant, and local Qwen 2.5 generation.",
    "decision": "Heading-aware chunks use 250-word windows with 40-word overlap for oversized sections. Top-3 retrieval filters scores below 0.50. With no qualifying context, the application returns a fixed response without calling the LLM.",
    "screenshot": "hr-sources.jpg",
    "caption": "Actual source drawer: document IDs, chunk IDs, and similarity scores make the synthetic answer traceable. Original Indonesian-language interface.",
    "metrics": [
      {
        "value": "12/12",
        "label": "Positive retrieval hits @3"
      },
      {
        "value": "6/6",
        "label": "RAG benchmark cases passed"
      },
      {
        "value": "25.2 s",
        "label": "Mean positive-answer latency"
      }
    ],
    "evaluation": "Stored reports reject 3/3 unsupported retrieval queries. RAG checks cover four answerable and two unsupported cases, assessing sources, keywords, and citations. These small synthetic baselines do not establish production accuracy.",
    "limitation": "Limits: no reranker, authentication, or stale-chunk removal. Next steps are adversarial evaluation and incremental index cleanup; positive answers currently take about 25 seconds.",
    "repo": "https://github.com/ikhsanhaidar/hr-policy-rag-assistant",
    "evidence": "Evidence: v0.1.0 repository and stored evaluation reports · Local revision 3c94d89"
  },
  "agri": {
    "title": "AgriScan AI",
    "subtitle": "Visual diagnosis with environmental context.",
    "scope": "Academic team project · Corn-leaf disease classification",
    "problem": "AgriScan combines corn-leaf image classification with environmental rules, explaining confidence adjustments and providing staged Integrated Pest Management recommendations.",
    "contribution": "My work within a four-person academic team covered CNN training/evaluation, rule-system integration, and the Flask workflow. Results below describe the team project, without independent field validation.",
    "screenshot": "agri-input.jpg",
    "caption": "Actual input screen pairs a leaf image with humidity, season, temperature, and plant age. Original Indonesian-language interface.",
    "classes": "Leaf spot · Leaf blight · Rust · Healthy",
    "approach": "The CNN supplies a class and initial confidence. Environmental rules adjust confidence and record a reason; weighted fusion combines the two confidence values.",
    "decision": "Keeping the CNN weight larger and showing rule adjustments makes contextual reasoning inspectable. Adjusted confidence is not calibrated probability or proof of better generalization.",
    "metrics": [
      {
        "value": "96.8%",
        "label": "Reported combined accuracy"
      },
      {
        "value": "94.2%",
        "label": "Reported CNN baseline"
      },
      {
        "value": "5,368",
        "label": "Public dataset images"
      }
    ],
    "evaluation": "Reported project results from the academic report and CV. The supplied material does not establish a reproducible evaluation split, test-set size, or independent field validation. The dataset is public; I did not personally collect it in the field.",
    "improvement": "Next: compare CNN-only and hybrid outputs on one untouched test set under a fixed evaluation protocol.",
    "repo": "https://github.com/ikhsanhaidar/corn-leaf-disease-detection",
    "evidence": "Evidence: academic report, CV contribution statement, supplied UI, and local implementation"
  },
  "additional": [
    {
      "title": "PestGuard",
      "category": "COMPUTER VISION / TEAM PROJECT",
      "image": "pestguard.jpg",
      "problem": "Classify mustard-leaf images as With Pest or Without Pest.",
      "contribution": "Trained/integrated four CNN variants and built a model-evaluation dashboard, as recorded in my CV. Development used AI assistance.",
      "approach": "Scratch CNN, VGG16, Xception, and NASNetMobile predictions are exposed through Flask.",
      "evidence": "Report: 1,000 public images; 80/10/10 split; 96% NASNetMobile and 95% Xception test accuracy. Field performance is unverified.",
      "link": "https://github.com/ikhsanhaidar/project-hama-sawi",
      "linkLabel": "Repository & project code"
    },
    {
      "title": "Museum Catur Indonesia",
      "subtitle": "Event Registration & Payment",
      "category": "WEB APPLICATION / TEAM CONTRIBUTION",
      "image": "museum.jpg",
      "problem": "Connect event registration to a trackable payment flow.",
      "contribution": "Frontend/UI design, initial application logic, and Midtrans Snap integration within a team application.",
      "approach": "CodeIgniter 3/PHP and MySQL connect registration to payments; Bootstrap/jQuery support the interface.",
      "evidence": "Supplied interface and implementation report. No measured business impact is claimed. The museum does not permit public source-code sharing.",
      "link": null,
      "linkLabel": "Implementation evidence reviewed locally"
    },
    {
      "title": "MLOps / Machine Learning Workflow",
      "category": "COURSEWORK / ML ENGINEERING",
      "problem": "Make model development repeatable and inspectable.",
      "contribution": "Coursework in preprocessing, training, experiment tracking, and CI workflows.",
      "approach": "Python, MLflow/DagsHub, GitHub Actions, and Docker connect model runs, recorded settings, and workflow automation.",
      "evidence": "Coursework scope; no verified deployment, monitoring, or quantitative performance claim.",
      "link": null,
      "linkLabel": "Coursework summary"
    }
  ],
  "research": {
    "title": "Research, leadership & next steps",
    "publicationTitle": "Pengujian Fungsional Website eCampus Universitas Bina Insani Menggunakan Alpha dan Beta Testing",
    "publicationRole": "Co-author · CHAIN: Journal of Computer Technology, Computer Engineering, and Informatics",
    "publicationDescription": "Co-authored functional black-box and user-acceptance testing of an academic website, combining test scenarios with feedback from 36 respondents.",
    "publicationStatus": "Publisher listing: Vol. 4(4), pp. 482–494 · Issue in progress · Listed date: 1 October 2026.",
    "article": "https://ejournal.techcart-press.com/index.php/chain/article/view/343",
    "doi": "https://doi.org/10.58602/chain.v4i4.343",
    "leadership": [
      {
        "role": "Volunteer Technology Facilitator",
        "organization": "Museum Catur Indonesia",
        "date": "24 November 2025",
        "text": "Introduced and explained museum technology to participants in an Information Technology Implementation activity."
      },
      {
        "role": "Human Resource Development Division Member",
        "organization": "BEM Universitas Bina Insani",
        "date": "September 2024 – September 2025",
        "text": "Supported recruitment, selection, and four months of onboarding, training, and mentorship."
      },
      {
        "role": "Vice President, OSIS · Chief Treasurer, OSPAA",
        "organization": "MAS Al-Falah Nagreg Bandung / Pesantren Al-Quran Al-Falah",
        "date": "June 2022 – February 2023",
        "text": "Practiced coordination across student divisions, budgeting, and financial reporting."
      }
    ],
    "abilities": [
      {
        "title": "Models & evaluation",
        "text": "Training, baselines, holdout interpretation, and explicit limits on reported results."
      },
      {
        "title": "Retrieval & applications",
        "text": "Document ingestion, source references, local inference, APIs, and reviewable workflows."
      },
      {
        "title": "Communication & delivery",
        "text": "Technical documentation, user-facing explanations, coordination, and team contribution."
      }
    ]
  }
};
