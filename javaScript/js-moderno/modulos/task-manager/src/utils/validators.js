import { type } from "node:os"

export function validString(taskTitle) {
  if (typeof taskTitle !== "string") throw new Error("The field must be a string")

  const title = taskTitle.trim()

  if (title === "") throw new Error("The field cannot be empty")

  return title
}

export function isArray(tasks) {
  if (!Array.isArray(tasks)) throw new Error("Não é um array")
}

export function isBoolean(value) {
  if(typeof value !== "boolean") {
    throw new Error("The field must be a boolean")
  }

  return value
}
