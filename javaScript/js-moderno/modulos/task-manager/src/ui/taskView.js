export function createTaskCard(task) {
    // li
    const card = document.createElement("li")
    card.classList.add("card")
    card.dataset.id = task.id // recebe o id

    // checkbox
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.classList.add("task-checkbox")
    checkbox.checked = task.completed // recebe true or false
    checkbox.setAttribute("aria-label", "Mark task as completed")

    // span
    const title = document.createElement("span")
    title.classList.add("task-title")
    title.textContent = task.title // recebe o título da task

    // actions container
    const actions = document.createElement("div")
    actions.classList.add("task-actions")

    // edit button
    const editButton = document.createElement("button")
    editButton.type = "button"
    editButton.classList.add("edit")
    editButton.setAttribute("aria-label", "Edit task")

    // edit icon
    const editIcon = document.createElement("i")
    editIcon.classList.add("fi", "fi-sr-file-edit")
    editIcon.setAttribute("aria-hidden", "true")

    // delete button
    const deleteButton = document.createElement("button")
    deleteButton.type = "button"
    deleteButton.classList.add("delete")
    deleteButton.setAttribute("aria-label", "Delete task")
    deleteButton.disabled = !task.completed //if different from true , button disable

    // delete icon
    const deleteIcon = document.createElement("i")
    deleteIcon.classList.add("fi", "fi-sr-trash-restore-alt")
    deleteIcon.setAttribute("aria-hidden", "true")

    // appends
    editButton.append(editIcon)
    deleteButton.append(deleteIcon)

    actions.append(
        editButton,
        deleteButton
    )

    card.append(
        checkbox,
        title,
        actions
    )

    return card
}

export function renderTasks(tasks, taskList) {
    // Limpar a lista
    taskList.replaceChildren()

    // Percorrer todas as tarefas
    tasks.forEach((task) => {
        const card = createTaskCard(task)

        taskList.append(card)
    })
}