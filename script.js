// 1. Branch & Semester wise subjects
const syllabus = {
    CSE: {
        1: ["Mathematics 1", "Physics", "Programming & Problem Solving", "Communication Skills"],
        2: ["Mathematics 2", "Chemistry", "Engineering Graphics", "Basic Electrical Engineering"],
        3: ["Data Structures", "Discrete Mathematics", "Digital Electronics", "Object Oriented Programming"],
        4: ["Database Management Systems", "Operating Systems", "Computer Networks", "Mathematics 3"]
    },
    Mechanical: {
        1: ["Mathematics 1", "Mechanics", "Physics", "Basic Civil and Mechanical Engineering"],
        2: ["Mathematics 2", "Chemistry", "Engineering Graphics", "Thermodynamics Basics"],
        3: ["Strength of Materials", "Fluid Mechanics", "Manufacturing Processes", "Mathematics 3"]
    },
    "E&TC": {
        1: ["Mathematics 1", "Physics", "Basic Electrical and Electronics Engineering"],
        2: ["Mathematics 2", "Chemistry", "Programming & Problem Solving"],
        3: ["Digital Electronics and Microprocessor", "Signals & Systems", "Electronic Circuits"]
    },
    Civil: {
        1: ["Mathematics 1", "Mechanics", "Basic Civil and Mechanical Engineering"],
        2: ["Mathematics 2", "Engineering Graphics", "Physics"],
        3: ["Surveying", "Building Construction", "Fluid Mechanics"]
    },
    Electrical: {
        1: ["Mathematics 1", "Basic Electrical and Electronics Engineering", "Physics"],
        2: ["Mathematics 2", "Chemistry", "Engineering Graphics"],
        3: ["Electrical Machines", "Network Analysis", "Power Systems"]
    },
    AIML: {
        1: ["Mathematics 1", "Programming & Problem Solving", "Physics"],
        2: ["Mathematics 2", "Linear Algebra", "Statistics Basics"],
        3: ["Data Structures", "Discrete Mathematics", "Python for Data Science"]
    }
};

// 2. Sample Question Papers Database (No external PDFs needed)
const papers = [
    {
        id: 1,
        branch: "CSE",
        semester: "3",
        subject: "Data Structures",
        year: "2025",
        questions: [
            "Q1. Explain time and space complexity with Big-O notation. Compare Array vs Linked List. (10 Marks)",
            "Q2. Convert the infix expression A + B * (C - D) / E to postfix using a stack. Show each step. (10 Marks)",
            "Q3. Write algorithms for Inorder, Preorder, and Postorder traversal of a Binary Tree. (10 Marks)",
            "Q4. Explain Dijkstra's shortest path algorithm with a suitable example. (10 Marks)"
        ]
    },
    {
        id: 2,
        branch: "CSE",
        semester: "3",
        subject: "Discrete Mathematics",
        year: "2024",
        questions: [
            "Q1. Prove using Mathematical Induction: 1 + 2 + 3 + ... + n = n(n+1)/2. (10 Marks)",
            "Q2. Define Equivalence Relation. Check whether R = {(a,b) | a - b is divisible by 3} is an equivalence relation. (10 Marks)",
            "Q3. Explain Pigeonhole Principle and solve two practical examples. (10 Marks)",
            "Q4. Differentiate between Eulerian and Hamiltonian graphs with diagrams. (10 Marks)"
        ]
    },
    {
        id: 3,
        branch: "CSE",
        semester: "1",
        subject: "Mathematics 1",
        year: "2025",
        questions: [
            "Q1. Find the rank of a 3x3 matrix using Echelon form. (10 Marks)",
            "Q2. State and verify Rolle's Theorem for f(x) = x^2 - 4x + 3 on [1, 3]. (10 Marks)",
            "Q3. Evaluate the Taylor series expansion of sin(x) around x = 0. (10 Marks)",
            "Q4. Solve the partial differential equation using Euler's theorem for homogeneous functions. (10 Marks)"
        ]
    },
    {
        id: 4,
        branch: "Mechanical",
        semester: "1",
        subject: "Mechanics",
        year: "2024",
        questions: [
            "Q1. State Lami's Theorem and derive conditions for equilibrium of concurrent forces. (10 Marks)",
            "Q2. Calculate the centroid of a T-section beam with given dimensions. (10 Marks)",
            "Q3. Explain laws of dry friction and solve a ladder friction numerical. (10 Marks)",
            "Q4. Derive the equation of trajectory for projectile motion. (10 Marks)"
        ]
    },
    {
        id: 5,
        branch: "E&TC",
        semester: "3",
        subject: "Digital Electronics and Microprocessor",
        year: "2025",
        questions: [
            "Q1. Simplify the Boolean function F(A,B,C,D) using a 4-variable K-Map. (10 Marks)",
            "Q2. Explain JK Flip-Flop with truth table and race-around condition. (10 Marks)",
            "Q3. Draw and explain the architecture of the 8085 Microprocessor. (10 Marks)",
            "Q4. Write an assembly program to add two 8-bit numbers and store the result. (10 Marks)"
        ]
    },
    {
        id: 6,
        branch: "AIML",
        semester: "3",
        subject: "Python for Data Science",
        year: "2025",
        questions: [
            "Q1. Differentiate between Python Lists, Tuples, Sets, and Dictionaries with examples. (10 Marks)",
            "Q2. Explain NumPy broadcasting and vectorization with code snippets. (10 Marks)",
            "Q3. How do you handle missing values and duplicates in Pandas DataFrames? (10 Marks)",
            "Q4. Write a script using Matplotlib to plot a bar chart and scatter plot. (10 Marks)"
        ]
    }
];

// 3. Dynamic Subject Dropdown Updater
const branchSelect = document.getElementById("branch");
const semesterSelect = document.getElementById("semester");
const subjectSelect = document.getElementById("subject");

function updateSubjects() {
    const branch = branchSelect.value;
    const sem = semesterSelect.value;
    const subjects = (syllabus[branch] && syllabus[branch][sem]) || ["No subjects added for this semester yet"];

    subjectSelect.innerHTML = subjects
        .map(sub => `<option value="${sub}">${sub}</option>`)
        .join("");
}

branchSelect.addEventListener("change", updateSubjects);
semesterSelect.addEventListener("change", updateSubjects);
updateSubjects(); // Run once on page load

// 4. Open Printable Sample Paper (Works without real PDFs!)
function openPaper(paperId) {
    const paper = papers.find(p => p.id === paperId);
    if (!paper) return;

    const win = window.open("", "_blank");
    win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${paper.subject} (${paper.year}) - PYQ</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; line-height: 1.6; color: #111; }
                .header { text-align: center; border-bottom: 2px solid #222; padding-bottom: 15px; margin-bottom: 25px; }
                .meta { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 20px; }
                .question { margin: 18px 0; font-size: 16px; }
                .print-btn { display: inline-block; margin-top: 25px; padding: 10px 20px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 15px; }
                @media print { .print-btn { display: none; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h2>END SEMESTER EXAMINATION - ${paper.year}</h2>
                <h3>${paper.subject}</h3>
                <p>Department of ${paper.branch} | Semester ${paper.semester}</p>
            </div>
            <div class="meta">
                <span>Time: 3 Hours</span>
                <span>Max Marks: 40</span>
            </div>
            ${paper.questions.map(q => `<div class="question">${q}</div>`).join("")}
            <button class="print-btn" onclick="window.print()">Download / Save as PDF</button>
        </body>
        </html>
    `);
    win.document.close();
}

// 5. Render Results
function renderResults(list, heading) {
    const resultsBox = document.getElementById("results");
    resultsBox.style.display = "block";

    if (list.length === 0) {
        resultsBox.innerHTML = `<h3>${heading}</h3><p>No papers uploaded for this selection yet.</p>`;
        return;
    }

    resultsBox.innerHTML = `<h3>${heading} (${list.length})</h3>` + list.map(p => `
        <div class="paper-item">
            <div>
                <strong>${p.subject}</strong> (${p.year})<br>
                <small>${p.branch} • Semester ${p.semester}</small>
            </div>
            <a href="#" onclick="openPaper(${p.id}); return false;">View / Download PDF</a>
        </div>
    `).join("");
}

// 6. Find Papers Button
function findPapers() {
    const branch = branchSelect.value;
    const semester = semesterSelect.value;
    const subject = subjectSelect.value;

    const filtered = papers.filter(p =>
        p.branch === branch && p.semester === semester && p.subject === subject
    );

    renderResults(filtered, `Results for ${subject}`);
}

// 7. Live Search Bar
document.getElementById("search-input").addEventListener("input", function (e) {
    const query = e.target.value.trim().toLowerCase();
    const resultsBox = document.getElementById("results");

    if (!query) {
        resultsBox.style.display = "none";
        return;
    }

    const matched = papers.filter(p =>
        p.subject.toLowerCase().includes(query) || p.branch.toLowerCase().includes(query)
    );

    renderResults(matched, `Search results for "${e.target.value}"`);
});

// 8. Quick Access Department Cards
function quickFilter(branchName) {
    const matched = papers.filter(p => p.branch === branchName);
    renderResults(matched, `${branchName} Papers`);
    document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

// 9. Trending Papers
const trendingList = document.getElementById("trending-list");
trendingList.innerHTML = papers.slice(0, 3).map(p => `
    <li>
        <a href="#" onclick="openPaper(${p.id}); return false;">
            <i class="fa-solid fa-file-pdf"></i> ${p.subject} - ${p.branch} (${p.year})
        </a>
    </li>
`).join("");

// Placeholders
function showBookmarks(e) {
    e.preventDefault();
    alert("Bookmarks feature coming soon!");
}
function contributePaper() {
    alert("To contribute a paper, email your PDF to pyqportal@example.com!");
}
function login() {
    alert("Student login coming soon!");
}