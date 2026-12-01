export function createTaskCard(task) {
    // li
    const card = document.createElement("li")
    card.classList.add("card")
    card.dataset.id = task.id

    // checkbox
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.classList.add("task-checkbox")
    checkbox.checked = task.completed
    checkbox.setAttribute("aria-label", "Mark task as completed")

    // span
    const title = document.createElement("span")
    title.classList.add("task-title")
    title.textContent = task.title

    // appends
    card.append(
        checkbox,
        title
    )

    return card
}