
interface LaptopMockupProps {
  imageUrl?: string;
  text?: string;
}

const LaptopMockup = ({ imageUrl, text = "Preview Your Design" }: LaptopMockupProps) => {
  return (
    <div className="laptop my-12">
      <div className="screen">
        <div className="header"></div>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt="Design Preview" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="laptop-text">{text}</div>
        )}
      </div>
      <div className="keyboard"></div>
    </div>
  );
};

export default LaptopMockup;
