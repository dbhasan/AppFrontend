const ViewButton = ({ onClickFn }) => {
  return (
    <div className="btn btn-success m-1" onClick={onClickFn}>
      <i className="bi bi-eye-slash"></i> View
    </div>
  )
}
export default ViewButton