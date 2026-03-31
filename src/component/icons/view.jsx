const ViewIcon = ({ onClickFn }) => {
    return (
        <div className="btn text-success" onClick={onClickFn}>
            <i className="bi bi-eye-slash"></i>
        </div>
    )
}
export default ViewIcon