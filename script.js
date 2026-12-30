
const searchInput = document.getElementById("searchInput");
const searchType = document.getElementById("searchType");
const searchBtn = document.getElementById("searchBtn");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const resetBtn = document.getElementById("resetBtn");

const companyTable = document.getElementById("companyTable");
const resultCount = document.getElementById("resultCount");
const resultSummary = document.getElementById("resultSummary");
const databaseStatus = document.getElementById("databaseStatus");
const tableInfo = document.getElementById("tableInfo");

let companies = [];

// Safely display dataset values in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Convert CSV text into rows, supporting quoted values
function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    text = text.replace(/^\uFEFF/, "");

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const next = text[i + 1];

        if (char === '"' && quoted && next === '"') {
            cell += '"';
            i++;
        } else if (char === '"') {
            quoted = !quoted;
        } else if (char === "," && !quoted) {
            row.push(cell.trim());
            cell = "";
        } else if ((char === "\n" || char === "\r") && !quoted) {
            if (char === "\r" && next === "\n") i++;
            row.push(cell.trim());

            if (row.some(value => value !== "")) {
                rows.push(row);
            }

            row = [];
            cell = "";
        } else {
            cell += char;
        }
    }

    if (cell !== "" || row.length > 0) {
        row.push(cell.trim());
        rows.push(row);
    }

    return rows;
}

// Normalize column headings
function normalizeHeader(header) {
    return header.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Find the correct column even if the CSV header has variations
function findColumn(headers, aliases) {
    return headers.findIndex(header => {
        const normalized = normalizeHeader(header);
        return aliases.some(alias =>
            normalized === normalizeHeader(alias)
        );
    });
}

// Convert CSV records into company objects
function prepareCompanies(rows) {
    if (!rows.length) {
        throw new Error("The CSV file is empty.");
    }

    const headers = rows[0];

    const columns = {
        name: findColumn(headers, [
            "Company Name", "Name", "Company"
        ]),
        number: findColumn(headers, [
            "Company Number", "Company No",
            "CIN", "Registration Number"
        ]),
        oldname: findColumn(headers, [
            "Old Name", "Previous Name",
            "Former Name", "Old Company Name"
        ]),
        state: findColumn(headers, [
            "State", "Registered State"
        ]),
        date: findColumn(headers, [
            "Incorporation Date", "Incorporated",
            "Date of Incorporation"
        ]),
        status: findColumn(headers, [
            "Status", "Company Status"
        ]),
        capital: findColumn(headers, [
            "Paid-up Capital", "Paid Up Capital",
            "Paidup Capital", "Paid-up Capital INR"
        ])
    };

    const missing = Object.entries(columns)
        .filter(([key, index]) => index === -1)
        .map(([key]) => key);

    if (missing.length) {
        throw new Error(
            "Missing required CSV columns: " + missing.join(", ") +
            ". Please check your column headings."
        );
    }

    return rows.slice(1).map(row => ({
        name: row[columns.name] || "",
        number: row[columns.number] || "",
        oldname: row[columns.oldname] || "",
        state: row[columns.state] || "",
        date: row[columns.date] || "",
        status: row[columns.status] || "",
        capital: row[columns.capital] || ""
    })).filter(company =>
        company.name || company.number
    );
}

// Load company dataset
async function loadDatabase() {
    try {
        databaseStatus.textContent = "Loading database...";

        const response = await fetch("companies.csv");

        if (!response.ok) {
            throw new Error("Could not load companies.csv");
        }

        const csvText = await response.text();
        const rows = parseCSV(csvText);

        companies = prepareCompanies(rows);

        initializeFilters();
        databaseStatus.textContent =
            `${companies.length} company records loaded`;

        databaseStatus.previousElementSibling.style.background = "#18a66a";

        renderCompanies();

    } catch (error) {
        console.error(error);

        databaseStatus.textContent = "Database not loaded";
        companyTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    ${escapeHTML(error.message)}
                    <br><br>
                    Select your CSV file to load the database.
                </td>
            </tr>
        `;

        showFilePicker();
    }
}

// Allow manual CSV upload if automatic loading fails
function showFilePicker() {
    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = ".csv";
    picker.id = "csvUpload";
    picker.style.marginTop = "15px";

    const section = document.querySelector(".database-status");
    section.after(picker);

    picker.addEventListener("change", async event => {
        const file = event.target.files[0];
        if (!file) return;

        try {
            const text = await file.text();
            companies = prepareCompanies(parseCSV(text));
            initializeFilters();
            databaseStatus.textContent =
                `${companies.length} company records loaded`;
            renderCompanies();
            picker.remove();
        } catch (error) {
            databaseStatus.textContent = "Invalid CSV file";
            alert(error.message);
        }
    });
}

// Populate state and status dropdowns
function initializeFilters() {
    const states = [...new Set(
        companies.map(c => c.state.trim()).filter(Boolean)
    )].sort();

    const statuses = [...new Set(
        companies.map(c => c.status.trim()).filter(Boolean)
    )].sort();

    stateFilter.innerHTML =
        '<option value="">All States</option>';

    statusFilter.innerHTML =
        '<option value="">All Statuses</option>';

    states.forEach(state => {
        stateFilter.add(new Option(state, state));
    });

    statuses.forEach(status => {
        statusFilter.add(new Option(status, status));
    });
}
// Words that almost every company has, so they are ignored
const COMMON_WORDS = ["private", "pvt", "limited", "ltd"];

function toWords(text) {
    return text.toLowerCase().split(/[^a-z0-9]+/)
        .filter(word => word && !COMMON_WORDS.includes(word));
}

// Number of typing mistakes between two words (swapped letters count as one)
function editDistance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
            }
        }
    }
    return d[a.length][b.length];
}

// Lower score is better. null means no match.
function wordScore(typed, words) {
    const allowed = typed.length >= 8 ? 2 : typed.length >= 4 ? 1 : 0;
    let best = null;

    for (const word of words) {
        let score = null;
        if (word === typed) score = 0;
        else if (word.startsWith(typed)) score = 0.5;
        else if (!/\d/.test(typed)) {
            const distance = editDistance(typed, word);
            if (distance <= allowed) score = distance;
        }
        if (score !== null && (best === null || score < best)) best = score;
    }
    return best;
}

// Every typed word must match some word in the text
function textScore(typedWords, text) {
    const words = toWords(text);
    let total = 0;

    for (const typed of typedWords) {
        const score = wordScore(typed, words);
        if (score === null) return null;
        total += score;
    }
    return total;
}

function searchScore(company, query, type) {
    const typedWords = toWords(query);
    const scores = [];

    if (type === "all" || type === "number") {
        const typed = query.replace(/[^a-z0-9]/gi, "").toLowerCase();
        const number = company.number.toLowerCase();
        if (typed && number.includes(typed)) scores.push(0);
        else if (typed.length >= 18 && editDistance(typed, number) <= 2) scores.push(2);
    }

    // Only "private limited" typed: match it as plain text
    if (!typedWords.length) {
        const plain = query.toLowerCase();
        if (/[a-z0-9]/.test(plain) && company.name.toLowerCase().includes(plain)) scores.push(1);
    } else {
        if (type === "all" || type === "name") {
            const score = textScore(typedWords, company.name);
            if (score !== null) scores.push(score);
        }
        if (type === "all" || type === "oldname") {
            const score = textScore(typedWords, company.oldname);
            if (score !== null) scores.push(score + 0.2);
        }
    }

    return scores.length ? Math.min(...scores) : null;
}

// Search and filter company records, best matches first
function getFilteredCompanies() {
    const query = searchInput.value.trim();
    const type = searchType.value;
    const state = stateFilter.value;
    const status = statusFilter.value;

    return companies
        .filter(c => (!state || c.state === state) && (!status || c.status === status))
        .map(company => ({ company, score: query ? searchScore(company, query, type) : 0 }))
        .filter(result => result.score !== null)
        .sort((a, b) => a.score - b.score)
        .map(result => result.company);
}
// Search button
searchBtn.addEventListener("click", renderCompanies);

// Live search
searchInput.addEventListener("input", renderCompanies);

// Update results when filters change
searchType.addEventListener("change", renderCompanies);
stateFilter.addEventListener("change", renderCompanies);
statusFilter.addEventListener("change", renderCompanies);

// Reset all filters
resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchType.value = "all";
    stateFilter.value = "";
    statusFilter.value = "";

    renderCompanies();
});

// Press Enter to search
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        renderCompanies();
    }
});

// Start application
loadDatabase();
