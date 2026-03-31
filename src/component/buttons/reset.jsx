const ResetButton = ({ onClickFn, buttonText }) => {
  return (
    <div className="btn btn-dark m-1" onClick={onClickFn}>
      {buttonText}
    </div>
  )
}
export default ResetButton