
const SubmitButton = ({ onClickFn, buttonText, disabled }) => {
  return (
    <button
      type="submit"
      className="btn btn-primary m-1"
      onClick={onClickFn}
      disabled={disabled}
    >
      {buttonText}
    </button>
  );
};

export default SubmitButton;
