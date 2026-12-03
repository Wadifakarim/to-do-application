const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function getTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load tasks.");
  }

  return await response.json();
}
