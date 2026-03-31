const CreateButton = ({ onClickFn }) => {
  return (
    <div className="btn btn-primary m-1" onClick={onClickFn}>
      <i className="fas fa-plus-circle"></i> Add New
    </div>
  )
}
export default CreateButton