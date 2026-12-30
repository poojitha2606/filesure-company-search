const $ = id => document.getElementById(id);
const searchInput = $("searchInput"), searchType = $("searchType"), searchBtn = $("searchBtn");
const stateFilter = $("stateFilter"), statusFilter = $("statusFilter"), resetBtn = $("resetBtn");
const companyTable = $("companyTable"), resultCount = $("resultCount");
const resultSummary = $("resultSummary"), databaseStatus = $("databaseStatus"), tableInfo = $("tableInfo");

let companies = [];

// Safely display dataset values in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
}

// Convert CSV text into rows, supporting quoted values
function parseCSV(text) {
    const rows = [];
    let row = [], cell = "", quoted = false;
    text = text.replace(/^\uFEFF/, "") + "\n";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === '"' && quoted && text[i + 1] === '"') { cell += '"'; i++; }
        else if (char === '"') quoted = !quoted;
        else if (char === "," && !quoted) { row.push(cell.trim()); cell = ""; }
        else if (char === "\n" && !quoted) {
            row.push(cell.trim());
            if (row.some(value => value !== "")) rows.push(row);
            row = []; cell = "";
        } else cell += char;
    }
    return rows;
}

// Columns: company_number, name, old_name, state, incorporated, status, paid_up_capital_inr
function prepareCompanies(rows) {
    return rows.slice(1).map(([number, name, oldname, state, date, status, capital]) =>
        ({ number, name, oldname, state, date, status, capital }));
}

async function loadDatabase() {
    try {
        const response = await fetch("companies.csv");
        if (!response.ok) throw new Error("Could not load companies.csv");

        companies = prepareCompanies(parseCSV(await response.text()));
        initializeFilters();
        databaseStatus.textContent = `${companies.length} company records loaded`;
        renderCompanies();
    } catch (error) {
        console.error(error);
        databaseStatus.textContent = "Database not loaded";
        companyTable.innerHTML = `<tr><td colspan="7" class="empty-state">
            We could not load the company list. Please refresh the page.</td></tr>`;
    }
}

// Fill the state and status dropdowns
function initializeFilters() {
    const fill = (select, key) =>
        [...new Set(companies.map(c => c[key]).filter(Boolean))].sort()
            .forEach(value => select.add(new Option(value, value)));
    fill(stateFilter, "state");
    fill(statusFilter, "status");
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

// Display company results
function renderCompanies() {
    const filtered = getFilteredCompanies();
    const count = filtered.length;

    resultCount.textContent = count.toLocaleString("en-IN");
    resultSummary.textContent = `Showing ${count} of ${companies.length} company records`;
    tableInfo.textContent = `Displaying ${count} matching records`;

    if (count === 0) {
        const hasFilter = stateFilter.value || statusFilter.value;
        const hint = hasFilter
            ? "Press “Reset filters” and search again."
            : "Check the spelling, type fewer words, or try the old name or company number.";

        companyTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <strong>No matching companies found.</strong><br><br>${hint}
                </td>
            </tr>
        `;
        return;
    }

    const statusClasses = {
        "active": "status-active",
        "strike off": "status-inactive",
        "under liquidation": "status-liquidation",
        "amalgamated": "status-amalgamated"
    };

    companyTable.innerHTML = filtered.map(company => {
        const statusClass = statusClasses[company.status.toLowerCase()] || "status-other";
        const capital = company.capital
            ? Number(company.capital).toLocaleString("en-IN")
            : "—";

        return `
            <tr>
                <td><span class="company-name">${escapeHTML(company.name)}</span></td>
                <td><span class="company-number">${escapeHTML(company.number)}</span></td>
                <td>${escapeHTML(company.oldname || "—")}</td>
                <td>${escapeHTML(company.state)}</td>
                <td>${escapeHTML(company.date)}</td>
                <td><span class="${statusClass}">${escapeHTML(company.status)}</span></td>
                <td>${escapeHTML(capital)}</td>
            </tr>
        `;
    }).join("");
}

searchBtn.addEventListener("click", renderCompanies);
searchInput.addEventListener("input", renderCompanies);   // Enter also works: results are live
[searchType, stateFilter, statusFilter].forEach(el => el.addEventListener("change", renderCompanies));

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchType.value = "all";
    stateFilter.value = "";
    statusFilter.value = "";
    renderCompanies();
});

loadDatabase();
