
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

// Search and filter company records
function getFilteredCompanies() {
    const query = searchInput.value.trim().toLowerCase();
    const type = searchType.value;
    const selectedState = stateFilter.value;
    const selectedStatus = statusFilter.value;

    return companies.filter(company => {

        const name = company.name.toLowerCase();
        const number = company.number.toLowerCase();
        const oldname = company.oldname.toLowerCase();

        let matchesSearch = true;

        if (query) {
            if (type === "name") {
                matchesSearch = name.includes(query);
            } else if (type === "number") {
                matchesSearch = number.includes(query);
            } else if (type === "oldname") {
                matchesSearch = oldname.includes(query);
            } else {
                matchesSearch =
                    name.includes(query) ||
                    number.includes(query) ||
                    oldname.includes(query);
            }
        }

        const matchesState =
            !selectedState || company.state === selectedState;

        const matchesStatus =
            !selectedStatus || company.status === selectedStatus;

        return matchesSearch && matchesState && matchesStatus;
    });
}

// Display company results
function renderCompanies() {
    const filtered = getFilteredCompanies();

    resultCount.textContent = filtered.length.toLocaleString("en-IN");

    resultSummary.textContent =
        `Showing ${filtered.length} of ${companies.length} company records`;

    tableInfo.textContent =
        `Displaying ${filtered.length} matching records`;

    if (filtered.length === 0) {
        companyTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <strong>No matching companies found.</strong>
                    <br><br>
                    Try another company name, number or filter.
                </td>
            </tr>
        `;
        return;
    }

    companyTable.innerHTML = filtered.map(company => {
        const status = company.status.toLowerCase();

        let statusClass = "status-other";

if (status.includes("active")) {
    statusClass = "status-badge";
} else if (
    status.includes("inactive") ||
    status.includes("strike") ||
    status.includes("closed") ||
    status.includes("dissolved")
) {
    statusClass = "status-badge status-inactive";
}


        

        if (status.includes("active")) {
            statusClass = "status-badge";
        } else if (
            status.includes("inactive") ||
            status.includes("strike") ||
            status.includes("closed") ||
            status.includes("dissolved")
        ) {
            statusClass = "status-badge status-inactive";
        }

        return `
            <tr>
                <td>
                    <span class="company-name">
                        ${escapeHTML(company.name || "Not available")}
                    </span>
                    <span class="company-label">
                        Registered Company
                    </span>
                </td>

                <td>
                    <span class="company-number">
                        ${escapeHTML(company.number || "—")}
                    </span>
                </td>

                <td>${escapeHTML(company.oldname || "—")}</td>
                <td>${escapeHTML(company.state || "—")}</td>
                <td>${escapeHTML(company.date || "—")}</td>

                <td>
                    <span class="${statusClass}">
                        ${escapeHTML(company.status || "Unknown")}
                    </span>
                </td>

                <td>${escapeHTML(company.capital || "—")}</td>
            </tr>
        `;
    }).join("");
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
