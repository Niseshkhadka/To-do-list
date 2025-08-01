function Todo({ item }) {
  const handleEdit()
  return (
    <tr>
      <td>{item?.id}</td>
      <td>{item?.title}</td>
      <td>{item?.completed ? "Completed" : "Pending"}</td>
       <td>
        <div>
          <button>Edit</button>
          <button>Delete</button>

        </div>
       </td>
    </tr>
  );
}
export default Todo;
