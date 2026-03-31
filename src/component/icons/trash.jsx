const TrashIcon = ({ onClickFn }) => {
    return (
        <div className="btn text-danger" onClick={onClickFn}>
            <i className="bi bi-trash"></i>
        </div>
    )
}
export default TrashIcon