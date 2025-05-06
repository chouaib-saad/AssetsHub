import { useNavigate } from 'react-router-dom';

function RedirectButton() {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate('/home');
  };

  return (
    <button onClick={goToHome}>
      Go to Home Page
    </button>
  );
}

export default RedirectButton;
