const TrashIcon = ({ onClickFn }) => {
    return (
        <div className="btn btn-danger mx-1" onClick={onClickFn}>
            <i className="bi bi-trash"></i>
        </div>
    )
}
export default TrashIcon