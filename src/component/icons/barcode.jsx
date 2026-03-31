const BarCodeIcon = ({ onClickFn }) => {
    return (
        <div className="btn text-dark" onClick={onClickFn}>
            <i className="bi bi-upc-scan"></i>
        </div>
    )
}
export default BarCodeIcon