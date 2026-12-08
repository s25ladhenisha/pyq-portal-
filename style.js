// Sample papers data (baad mein isko papers.json ya Supabase se replace kar sakte ho)
const papers = [
    { branch: "CSE", semester: "3", subject: "Data Structures", year: "2025", url: "#" },
    { branch: "CSE", semester: "3", subject: "Discrete Mathematics", year: "2024", url: "#" },
    { branch: "CSE", semester: "1", subject: "Mathematics 1", year: "2025", url: "#" },
    { branch: "Mechanical", semester: "1", subject: "Mechanics", year: "2024", url: "#" },
    { branch: "E&TC", semester: "3", subject: "Digital Electronics and Microprocessor", year: "2025", url: "#" },
    { branch: "AIML", semester: "2", subject: "Mathematics 2", year: "2025", url: "#" }
];

// Render results into the page
function renderResults(list, heading) {
    const resultsBox = document.getElementById("results");
    resultsBox.style.display = "block";

    if (list.length === 0) {
        resultsBox.innerHTML = `<h3>${heading}</h3><p>No papers found yet. Try another subject or upload one!</p>`;
        return;
    }

    resultsBox.innerHTML = `<h3>${heading} (${list.length})</h3>` + list.map(p => `
        <div class="paper-item">
            <div>
                <strong>${p.subject}</strong> (${p.year})<br>
                <small>${p.branch} • Semester ${p.semester}</small>
            </div>
            <a href="${p.url}" target="_blank">Download PDF</a>
        </div>
    `).join("");
}

// Find Papers button
function findPapers() {
    const branch = document.getElementById("branch").value;
    const semester = document.getElementById("semester").value;
    const subject = document.getElementById("subject").value;

    const filtered = papers.filter(p =>
        p.branch === branch && p.semester === semester && p.subject === subject
    );

    renderResults(filtered, `Results for ${subject}`);
}

// Live search bar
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

// Quick Access Department Cards
function quickFilter(branchName) {
    const matched = papers.filter(p => p.branch === branchName);
    renderResults(matched, `${branchName} Papers`);
    document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

// Populate Trending Papers on load
const trendingList = document.getElementById("trending-list");
trendingList.innerHTML = papers.slice(0, 3).map(p => `
    <li><a href="${p.url}"><i class="fa-solid fa-file-pdf"></i> ${p.subject} - ${p.branch} (${p.year})</a></li>
`).join("");

// Navigation placeholders
function showBookmarks(e) {
    e.preventDefault();
    alert("Bookmarks feature coming soon!");
}

function contributePaper() {
    alert("Upload modal / Supabase storage connect karenge next step mein!");
}

function login() {
    alert("Login feature coming soon!");
}