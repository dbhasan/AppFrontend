const EditButton = ({ onClickFn }) => {
  return (
    <div className="btn btn-primary m-1" onClick={onClickFn}>
      <i className="bi bi-pencil-square"></i> Edit
    </div>
  )
}
export default EditButton