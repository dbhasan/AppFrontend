const PrintButton = ({ onClickFn }) => {
  return (
    <div className="btn btn-danger d-flex align-items-center gap-1 rounded-1" onClick={onClickFn}>
      <i className="bi bi-printer"></i> Print
    </div>
  )
}
export default PrintButton