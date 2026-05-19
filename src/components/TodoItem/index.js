import './index.css'

const TodoItem = props => {
  const {todoItemDetails, deleteTodo} = props
  const {id, title} = todoItemDetails
  const onClickDelete = () => {
    deleteTodo(id)
  }
  return (
    <li className="list-item">
      <p>{title}</p>
      <button className="delete-button" type="button" onClick={onClickDelete}>
        delete
      </button>
    </li>
  )
}

export default TodoItem
