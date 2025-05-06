
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const CartButton = () => {
  const navigate = useNavigate();

  return (
    <Button 
      variant="outline" 
      size="icon" 
      className="relative"
      onClick={() => navigate("/cart")}
    >
      <ShoppingCart className="h-[1.2rem] w-[1.2rem]" />
      <span className="sr-only">View cart</span>
      <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
        0
      </div>
    </Button>
  );
};

export default CartButton;
