const DeleteButton = ({ onClickFn }) => {
  return (
    <div className="btn btn-danger m-1" onClick={onClickFn}>
      <i className="bi bi-trash"></i> Delete
    </div>
  )
}
export default DeleteButton