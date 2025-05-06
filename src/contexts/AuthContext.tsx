import { createContext, useContext, useEffect, useState } from "react";
import { auth, firestore } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  UserCredential,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<UserCredential>;
  signup: (email: string, password: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  username: string | null;
  authError: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [username, setUsername] = useState<string | null>(() => {
    return localStorage.getItem("username") || null;
  });
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed:", user ? `User: ${user.uid}` : "No user");
      setCurrentUser(user);

      if (user) {
        try {
          const userDoc = await getDoc(doc(firestore, "users", user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUsername(data.username);
            localStorage.setItem("username", data.username);
            console.log("Username fetched:", data.username);
          } else {
            console.log("User document doesn't exist in Firestore");
            setUsername(null);
            localStorage.removeItem("username");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUsername(null);
        localStorage.removeItem("username");
      }
    });

    return () => unsubscribe();
  }, []);

  const signup = async (email: string, password: string, username: string) => {
    setAuthError(null);
    try {
      console.log("Starting signup process:", { email, username });
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log("User created:", user.uid);

      await setDoc(doc(firestore, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        username,
        createdAt: new Date().toISOString(),
      });

      console.log("User data stored in Firestore");
      setUsername(username);
      localStorage.setItem("username", username);
    } catch (err: any) {
      console.error("Signup error:", err);

      if (err.code === "auth/email-already-in-use") {
        setAuthError("Email is already in use");
      } else if (err.code === "auth/invalid-email") {
        setAuthError("Invalid email format");
      } else if (err.code === "auth/weak-password") {
        setAuthError("Password is too weak");
      } else if (err.code === "auth/configuration-not-found") {
        setAuthError("Firebase Auth configuration issue - check Firebase console");
      } else {
        setAuthError(err.message || "Failed to create account");
      }

      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    setAuthError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential;
    } catch (err: any) {
      console.error("Login error:", err);

      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setAuthError("Invalid email or password");
      } else {
        setAuthError(err.message || "Failed to login");
      }

      throw err;
    }
  };

  const logout = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setUsername(null);
      localStorage.removeItem("username");
    } catch (err) {
      console.error("Logout error:", err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        signup,
        logout,
        username,
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
