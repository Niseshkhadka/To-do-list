import Todo from "./Todo";

function TodoList({ todos }) {
  return (
    <div>
      <table>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
        {todos && todos.length > 0 ? (
          todos?.map((item, index) => <Todo key={index} item={item} />)
        ) : (
          <p>Seems lonely in here, what are you up to!! </p>
        )}
      </table>
    </div>
  );
}
export default TodoList;
