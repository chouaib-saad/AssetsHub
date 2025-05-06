import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const SplineHero = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Only show the UI after mounting to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full h-[600px] relative bg-white dark:bg-black">
      <iframe 
        src='https://my.spline.design/glowingplanetparticles-u12AK6v7OMQyCOlcKJU0Erlw/' 
        frameBorder='0' 
        width='100%' 
        height='100%'
        title="3D Planet Animation"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 dark:via-black/50 to-background" />
    </div>
  );
};

export default SplineHero;
