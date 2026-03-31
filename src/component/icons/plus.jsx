const PlusIcon = ({ onClickFn }) => {
  return (
    <div className="btn text-primary" onClick={onClickFn}>
      <i className="fas fa-plus-circle"></i>
    </div>
  )
}
export default PlusIcon