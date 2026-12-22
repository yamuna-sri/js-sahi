const getTodo = async (id) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const todo = await response.json();
    return todo;
  } catch (error) {
    console.log(`Could not get todo ${id}: ${error.message}`);
    return null;
  }
};
const main = async () => {
  console.log("Fetching...");
  const todo = await getTodo(1);
  console.log(todo);
  if (todo !== null) {
    const { title, completed } = todo;
    console.log(`Title: ${title}`);
    console.log(`Done? ${completed}`);
  }
  const missing = await getTodo(99999);
  console.log("missing result:", missing);
  console.log("Finished");
};
main();