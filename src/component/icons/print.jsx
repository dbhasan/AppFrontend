const PrintIcon = ({ onClickFn }) => {
    return (
        <div className="btn text-danger" onClick={onClickFn}>
            <i className="bi bi-printer"></i>
        </div>
    )
}
export default PrintIcon