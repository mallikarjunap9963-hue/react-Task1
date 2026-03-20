import "../App.css";

type ChildProps = {
  onClick: () => void;
};

const ChildButton = ({ onClick }: ChildProps) => {
  return (
    <button className="btn" onClick={onClick}>
      Click Me
    </button>
  );
};

export default ChildButton;