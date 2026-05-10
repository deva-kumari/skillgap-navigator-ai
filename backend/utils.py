import PyPDF2
import docx
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# 🎯 Role-based skills (EXPANDED)
ROLE_SKILLS = {
    "Data Analyst": [
        "python", "sql", "excel", "power bi",
        "tableau", "statistics", "pandas", "numpy",
        "data visualization", "data cleaning"
    ],

    "Software Engineer": [
        "python", "java", "react", "sql", "git",
        "data structures", "algorithms",
        "system design", "oop",
        "api development", "database design",
        "operating systems"
    ],
    "Software Developer": [
        "python", "java", "react", "sql", "git",
        "data structures", "algorithms",
        "system design", "oop",
        "api development", "database design",
        "operating systems"
    ],
    "Web Developer": [
        "html", "css", "javascript", "react", "node.js",
        "api development", "git", "database design"
    ],
    "UI/UX Designer": [
        "figma", "wireframing", "prototyping", "user research",
        "ui design", "ux design", "adobe xd"
    ],
    "DevOps Engineer": [
        "docker", "kubernetes", "aws", "ci/cd", "linux",
        "jenkins", "terraform", "bash", "python"
    ]
}

# 📄 Extract text from PDF or DOCX
def extract_text(file):
    filename = file.filename.lower()
    text = ""
    
    if filename.endswith(".pdf"):
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            text += page.extract_text() or ""
    elif filename.endswith(".docx"):
        doc = docx.Document(file)
        for para in doc.paragraphs:
            text += para.text + "\n"
            
    return text.lower()


# 🔍 Role-based skill extraction
def extract_skills(text, role):
    skills_db = ROLE_SKILLS.get(role, [])
    found_skills = []

    for skill in skills_db:
        if skill in text:
            found_skills.append(skill)

    return found_skills


# 📊 Score calculation
def calculate_score(skills, role):
    required = ROLE_SKILLS.get(role, [])

    weight = {
        "python": 2,
        "sql": 2,
        "react": 1.5,
        "statistics": 1.5,
        "pandas": 1.5,
        "numpy": 1.5,
        "data structures": 2,
        "algorithms": 2,
        "system design": 2
    }

    score = 0
    total = 0

    for skill in required:
        w = weight.get(skill, 1)
        total += w
        if skill in skills:
            score += w

    percentage = int((score / total) * 100) if total else 0

    matched = list(set(skills) & set(required))
    missing = list(set(required) - set(skills))

    return percentage, missing, matched


# 🧠 Learning path + GRAPH STRUCTURE
def generate_learning_path(missing):
    roadmap = {
        "python": ["Python Basics", "OOP", "Projects"],
        "java": ["Java Basics", "OOP", "Spring Boot"],
        "react": ["JSX", "Hooks", "State Management"],
        "sql": ["Queries", "Joins", "Optimization"],
        "git": ["Version Control", "Branching"],

        "data structures": ["Arrays", "Linked List", "Trees", "Graphs"],
        "algorithms": ["Sorting", "Searching", "Dynamic Programming"],
        "system design": ["Scalability", "Load Balancing", "Caching"],
        "oop": ["Classes", "Inheritance", "Polymorphism"],
        "api development": ["REST APIs", "Authentication"],
        "database design": ["Normalization", "Indexing"],
        "operating systems": ["Processes", "Threads", "Memory Management"],

        "pandas": ["DataFrames", "Data Cleaning"],
        "numpy": ["Arrays", "Mathematical Operations"],
        "statistics": ["Probability", "Distributions"],
        "power bi": ["Dashboards"],
        "tableau": ["Visualization"]
    }

    learning_path = []
    graph = []

    for skill in missing:
        steps = roadmap.get(skill, [f"Learn {skill}"])

        # Add steps to path
        learning_path.extend(steps)

        # Create graph edges
        for i in range(len(steps) - 1):
            graph.append({
                "from": steps[i],
                "to": steps[i + 1]
            })

    return learning_path, graph


# 🔥 AI MATCH (FIXED)
def calculate_similarity(skills, role):
    required = ROLE_SKILLS.get(role, [])

    resume_text = " ".join(skills)
    job_text = " ".join(required)

    if not resume_text:
        return 0

    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([resume_text, job_text])

    similarity = cosine_similarity(vectors[0], vectors[1])[0][0]

    return int(similarity * 100)

# 🤔 INTERVIEW PREP
def generate_interview_questions(missing, role):
    INTERVIEW_QUESTIONS = {
        "python": "Can you explain the difference between a list and a tuple in Python?",
        "java": "What is the difference between an interface and an abstract class in Java?",
        "react": "Explain the concept of Virtual DOM and how React uses it.",
        "sql": "What is the difference between INNER JOIN and LEFT JOIN?",
        "git": "Explain how to resolve a merge conflict in Git.",
        "data structures": "What is the time complexity of searching in a Hash Table versus a Binary Search Tree?",
        "algorithms": "Explain how QuickSort works.",
        "system design": "How would you design a URL shortener like bit.ly?",
        "oop": "What are the four pillars of Object-Oriented Programming?",
        "api development": "What are the main differences between REST and GraphQL?",
        "database design": "What is database normalization?",
        "operating systems": "Explain the difference between a thread and a process.",
        "pandas": "How do you handle missing data in a pandas DataFrame?",
        "numpy": "What is the advantage of using NumPy arrays over standard Python lists?",
        "statistics": "Can you explain what P-value is?",
        "power bi": "What is DAX in Power BI?",
        "tableau": "What is a dual-axis chart in Tableau?",
        "excel": "How does VLOOKUP work in Excel?",
        "data visualization": "What are the key principles of effective data visualization?",
        "data cleaning": "What steps do you take to clean a messy dataset?"
    }

    ROLE_SPECIFIC_QUESTIONS = {
        "Data Analyst": [
            "Walk me through a time you had to explain complex data findings to a non-technical stakeholder.",
            "What is your preferred data visualization tool and why do you choose it over others?",
            "How do you approach a new dataset to understand its structure and identify anomalies?",
            "Describe a complex data analysis project you worked on and the impact it had on the business.",
            "How do you handle missing or incomplete data when performing an analysis?"
        ],
        "Software Engineer": [
            "Describe the architecture of the most complex system you have worked on. What were the trade-offs?",
            "How do you approach debugging a critical production issue under pressure?",
            "Can you explain your experience with CI/CD pipelines and your approach to automated testing?",
            "How do you ensure your code is scalable and maintainable for future developers?",
            "Tell me about a time you had to disagree with an engineering decision. How did you handle it?"
        ],
        "Software Developer": [
            "Describe the architecture of the most complex system you have worked on. What were the trade-offs?",
            "How do you approach debugging a critical production issue under pressure?",
            "Can you explain your experience with CI/CD pipelines and your approach to automated testing?",
            "How do you ensure your code is scalable and maintainable for future developers?",
            "Tell me about a time you had to disagree with an engineering decision. How did you handle it?"
        ]
    }

    questions = []
    
    # 1. Add questions based on missing skills first
    for skill in missing:
        if skill in INTERVIEW_QUESTIONS:
            questions.append({"skill": skill, "question": INTERVIEW_QUESTIONS[skill]})
            
    # 2. Add role-specific questions for every role
    if role in ROLE_SPECIFIC_QUESTIONS:
        # Add a couple of role specific questions
        for q in ROLE_SPECIFIC_QUESTIONS[role]:
            # Avoid adding too many questions, let's limit total questions to around 8
            if len(questions) < 8:
                questions.append({"skill": f"{role} Role Specific", "question": q})
    
    # 3. Fallback general questions if still empty (though it shouldn't be now)
    if not questions:
        questions.append({"skill": "General", "question": f"Why do you want to be a {role}?"})
        questions.append({"skill": "General", "question": "What is your biggest professional achievement?"})
        
    return questions[:8]