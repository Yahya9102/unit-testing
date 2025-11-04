export function saveTodo(title: string) {
  localStorage.setItem("todoTitle", title);
}
