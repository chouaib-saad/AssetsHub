// src/App.tsx
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner"; // 👈 Changed import
import { AppRouter } from "./routes";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        {/* Sonner Toaster with basic configuration */}
        <Toaster position="top-center" richColors expand={true} />
        
        <div className="min-h-screen bg-background text-foreground p-4">
          <div className="flex justify-end mb-4">
            <ThemeToggleButton />
          </div>
          <AppRouter />
        </div>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;