const ViewIcon = ({ onClickFn }) => {
    return (
        <div className="btn btn-success mx-1" onClick={onClickFn}>
            <i className="bi bi-eye-slash"></i>
        </div>
    )
}
export default ViewIcon