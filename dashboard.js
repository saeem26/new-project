let employees = loadEmployeesFromStorage();
let tasks = loadTasksFromStorage();

// Load employees from localStorage
function loadEmployeesFromStorage() {
    let stored = localStorage.getItem('employees');
    return stored ? JSON.parse(stored) : [];
}

// Save employees to localStorage
function saveEmployeesToStorage(employees) {
    localStorage.setItem('employees', JSON.stringify(employees));
}

// Load tasks from localStorage
function loadTasksFromStorage() {
    let stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
}

// Save tasks to localStorage
function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update employee status based on their current tasks
function updateEmployeeStatus(employee, tasks) {
    let employeeTasks = tasks.filter(t => t.employee === employee.name);
    employee.status = employeeTasks.length > 0 ? 'Busy' : 'Available';
}

// Recalculate all employee statuses based on current tasks
function recalculateAllEmployeeStatuses() {
    employees.forEach(emp => {
        updateEmployeeStatus(emp, tasks);
    });
    saveEmployeesToStorage(employees);
}

// Show employees
function loadEmployees() {
    let list = document.getElementById("employeeList");
    list.innerHTML = "";

    if (employees.length === 0) {
        list.innerHTML = '<li style="color: #999; font-style: italic; text-align: center; padding: 25px;">No employees yet</li>';
        return;
    }

    employees.forEach((emp, index) => {
        let li = document.createElement("li");
        let statusClass = emp.status === "Available" ? "available" : "busy";
        let taskCount = tasks.filter(t => t.employee === emp.name).length;

        li.innerHTML = `
            <div style="flex: 1;">
                <div style="font-weight: 500; color: #333;">${emp.name}</div>
                <div style="font-size: 13px; color: #666; margin-top: 4px;">${taskCount} task${taskCount !== 1 ? 's' : ''}</div>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
                <span class="status ${statusClass}">${emp.status}</span>
                <button onclick="removeEmployeeFromList(${index})" class="remove-btn" style="padding: 6px 12px; background: #6c757d; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600; transition: all 0.3s; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);">Remove</button>
            </div>
        `;
        list.appendChild(li);
    });
}

// Show tasks
function loadTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = '<li style="color: #999; font-style: italic; text-align: center; padding: 25px;">No tasks yet</li>';
        return;
    }

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = "task-item";
        li.innerHTML = `
            <div style="flex: 1;">
                <div style="font-weight: 500; color: #333; margin-bottom: 5px;">${task.description}</div>
                <div style="font-size: 13px; color: #666;">👤 ${task.employee}</div>
            </div>
            <button onclick="completeTask(${index})" style="margin-left: 10px; background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 600; transition: all 0.3s; white-space: nowrap; box-shadow: 0 2px 6px rgba(40, 167, 69, 0.3);">✓ Complete</button>
        `;
        list.appendChild(li);
    });
}

// Show task assignments
function loadAssignments() {
    let list = document.getElementById("assignmentList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = '<li style="color: #666; font-style: italic;">No tasks assigned yet</li>';
        return;
    }

    // Group tasks by employee
    let assignments = {};
    tasks.forEach(task => {
        if (!assignments[task.employee]) {
            assignments[task.employee] = [];
        }
        assignments[task.employee].push(task.description);
    });

    // Display assignments
    Object.keys(assignments).forEach(employee => {
        let li = document.createElement("li");
        li.innerHTML = `
            <strong>${employee}</strong>: ${assignments[employee].join(", ")}
        `;
        list.appendChild(li);
    });
}

function completeTask(index) {
    let task = tasks[index];
    let employee = employees.find(e => e.name === task.employee);

    tasks.splice(index, 1);

    // Update employee status based on remaining tasks
    if (employee) {
        updateEmployeeStatus(employee, tasks);
    }

    saveEmployeesToStorage(employees);
    saveTasksToStorage(tasks);
    loadEmployees();
    loadTasks();
    loadAssignments();

    showEmployeeMessage("Task completed!", "green");
}

// Remove employee
function removeEmployee() {
    let select = document.getElementById("removeEmployeeSelect");
    let employeeName = select.value.trim();

    if (employeeName === "") {
        showEmployeeMessage("Please select an employee to remove", "red");
        return;
    }

    // Find employee to remove
    let empIndex = employees.findIndex(e => e.name.toLowerCase() === employeeName.toLowerCase());

    if (empIndex === -1) {
        showEmployeeMessage("Employee not found", "red");
        return;
    }

    // Check if employee has tasks
    if (tasks.find(t => t.employee === employees[empIndex].name)) {
        showEmployeeMessage("Cannot remove employee with pending tasks", "red");
        return;
    }

    // Remove employee
    employees.splice(empIndex, 1);
    saveEmployeesToStorage(employees);
    loadEmployees();
    loadAssignments();
    updateEmployeeDatalist();
    updateRemoveEmployeeSelect();
    select.value = "";
    showEmployeeMessage("Employee removed successfully!", "green");
}

// Remove employee from list
function removeEmployeeFromList(index) {
    let emp = employees[index];
    
    // Check if employee has tasks
    if (tasks.find(t => t.employee === emp.name)) {
        showEmployeeMessage("Cannot remove employee with pending tasks", "red");
        return;
    }

    employees.splice(index, 1);
    saveEmployeesToStorage(employees);
    loadEmployees();
    loadAssignments();
    updateRemoveEmployeeSelect();
    showEmployeeMessage("Employee removed successfully!", "green");
}

// Update select dropdown with current employees
function updateRemoveEmployeeSelect() {
    let select = document.getElementById("removeEmployeeSelect");
    let currentValue = select.value;
    select.innerHTML = '<option value="">Select employee to remove</option>';

    employees.forEach(emp => {
        let option = document.createElement("option");
        option.value = emp.name;
        option.textContent = emp.name;
        select.appendChild(option);
    });

    select.value = currentValue;
}

// Show employee management message
function showEmployeeMessage(text, color) {
    let message = document.getElementById("employeeMessage");
    message.textContent = text;
    message.style.color = color === 'red' ? '#dc3545' : '#155724';
    message.style.backgroundColor = color === 'red' ? '#f8d7da' : '#d4edda';
    message.style.borderLeft = '4px solid ' + (color === 'red' ? '#dc3545' : '#28a745');
    message.style.paddingLeft = '12px';
    message.style.display = "block";
    message.style.animation = 'slideInDown 0.3s ease-out';
    
    setTimeout(() => {
        message.style.animation = 'slideOutUp 0.3s ease-out';
        setTimeout(() => {
            message.style.display = "none";
        }, 300);
    }, 3000);
}

// Load on page load
window.onload = function() {
    recalculateAllEmployeeStatuses();
    loadEmployees();
    loadTasks();
    loadAssignments();
    updateRemoveEmployeeSelect();
};
