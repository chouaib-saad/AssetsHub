
interface SpaceButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

const SpaceButton = ({ text, onClick, className = '' }: SpaceButtonProps) => {
  return (
    <button type="button" className={`btn-space ${className}`} onClick={onClick}>
      <strong>{text}</strong>
      <div className="container-stars">
        <div className="stars"></div>
      </div>

      <div className="glow">
        <div className="circle"></div>
        <div className="circle"></div>
      </div>
    </button>
  );
};

export default SpaceButton;
