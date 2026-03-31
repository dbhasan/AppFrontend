const PenIcon = ({ onClickFn }) => {
    return (
        <div className="btn btn-primary mx-1" onClick={onClickFn}>
            <i className="bi bi-pencil-square"></i>
        </div>
    )
}
export default PenIcon