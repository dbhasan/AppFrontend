const CommonButton = ({ onClickFn, buttonText, icon }) => {
    return (
        <div className="btn btn-primary d-flex align-items-center gap-1 rounded-1" onClick={onClickFn}>
            {icon && <i className={icon}></i>}
            {buttonText}
        </div>
    );
};

export default CommonButton;