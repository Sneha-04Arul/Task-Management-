let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentPage = 1;
const itemsPerPage = 5;

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    document.getElementById(page).classList.remove("hidden");
}

function saveToStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTable() {
    const table = document.getElementById("taskTable");
    table.innerHTML = "";

    let filtered = tasks;

    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;

    filtered.slice(start, end).forEach(task => {
        table.innerHTML += `
            <tr>
                <td>${task.title}</td>
                <td>${task.priority}</td>
                <td>${task.date}</td>
                <td>
                    <button onclick="editTask(${task.id})">Edit</button>
                    <button onclick="deleteTask(${task.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("pageNum").innerText = `Page ${currentPage}`;
}

function saveTask(event) {
    event.preventDefault();

    let id = document.getElementById("taskId").value;
    let title = document.getElementById("title").value;
    let desc = document.getElementById("desc").value;
    let priority = document.getElementById("priority").value;
    let date = document.getElementById("date").value;

    if (id) {
        let t = tasks.find(t => t.id == id);
        t.title = title;
        t.desc = desc;
        t.priority = priority;
        t.date = date;
    } else {
        tasks.push({
            id: Date.now(),
            title,
            desc,
            priority,
            date
        });
    }

    saveToStorage();
    renderTable();
    showPage('home');
}

function editTask(id) {
    let task = tasks.find(t => t.id == id);

    document.getElementById("taskId").value = task.id;
    document.getElementById("title").value = task.title;
    document.getElementById("desc").value = task.desc;
    document.getElementById("priority").value = task.priority;
    document.getElementById("date").value = task.date;

    document.getElementById("formTitle").innerText = "Edit Task";
    showPage('create');
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveToStorage();
    renderTable();
}

function sortTable(key) {
    tasks.sort((a, b) => a[key].localeCompare(b[key]));
    renderTable();
}

function searchTasks() {
    let q = document.getElementById("searchInput").value.toLowerCase();
    let rows = document.querySelectorAll("#taskTable tr");

    rows.forEach(row => {
        row.style.display = [...row.children][0].innerText.toLowerCase().includes(q) ? "" : "none";
    });
}

function nextPage() {
    if (currentPage * itemsPerPage < tasks.length) {
        currentPage++;
        renderTable();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
}

renderTable();
