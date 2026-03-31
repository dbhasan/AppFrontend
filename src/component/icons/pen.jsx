const PenIcon = ({ onClickFn }) => {
    return (
        <div className="btn text-warning" onClick={onClickFn}>
            <i className="bi bi-pencil-square"></i>
        </div>
    )
}
export default PenIcon