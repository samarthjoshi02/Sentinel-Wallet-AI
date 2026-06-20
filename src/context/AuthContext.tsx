"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithPopup,
  signOut,
  signInWithPhoneNumber,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  RecaptchaVerifier,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "@/utils/firebase";

interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  phoneNumber: string | null;
  photoURL: string | null;
  emailVerified?: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isDemoMode: boolean;
  error: string | null;
  setError: (err: string | null) => void;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, displayName?: string) => Promise<void>;
  loginWithPhone: (phoneNumber: string, recaptchaId: string) => Promise<any>;
  verifyOtp: (confirmationResult: any, code: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (displayName: string, photoURL?: string) => Promise<void>;
  enableDemoMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);

  // Monitor Firebase Auth state if configured
  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      setIsDemoMode(false);
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            phoneNumber: firebaseUser.phoneNumber,
            photoURL: firebaseUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${firebaseUser.uid}`,
            emailVerified: firebaseUser.emailVerified,
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Check local storage for persistent demo session
      const storedUser = localStorage.getItem("sentinel_demo_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setIsDemoMode(true);
      setLoading(false);
    }
  }, []);

  const loginWithGoogle = async () => {
    setError(null);
    if (!isDemoMode && auth && googleProvider) {
      try {
        await signInWithPopup(auth, googleProvider);
      } catch (err: any) {
        setError(err.message);
        throw err;
      }
    } else {
      // Simulate Google Sign-In in demo mode
      const demoUser: AuthUser = {
        uid: "demo-google-user-123",
        email: "demo.agent@gmail.com",
        displayName: "Sui Sentinel Demo Agent",
        phoneNumber: null,
        photoURL: "https://api.dicebear.com/7.x/bottts/svg?seed=demo-agent",
        emailVerified: true,
      };
      setUser(demoUser);
      localStorage.setItem("sentinel_demo_user", JSON.stringify(demoUser));
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    setError(null);
    if (!isDemoMode && auth) {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
      } catch (err: any) {
        setError(err.message);
        throw err;
      }
    } else {
      // Simulate Email Login in demo mode
      if (pass.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }
      const name = email.split("@")[0];
      const demoUser: AuthUser = {
        uid: `demo-email-user-${name}`,
        email: email,
        displayName: name.charAt(0).toUpperCase() + name.slice(1),
        phoneNumber: null,
        photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
        emailVerified: true,
      };
      setUser(demoUser);
      localStorage.setItem("sentinel_demo_user", JSON.stringify(demoUser));
    }
  };

  const signUpWithEmail = async (email: string, pass: string, displayName?: string) => {
    setError(null);
    if (!isDemoMode && auth) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
        if (displayName && userCredential.user) {
          await firebaseUpdateProfile(userCredential.user, {
            displayName,
          });
          setUser((prev) => prev ? { ...prev, displayName } : null);
        }
      } catch (err: any) {
        setError(err.message);
        throw err;
      }
    } else {
      // Simulate Email Sign Up in demo mode
      if (pass.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }
      const name = displayName || email.split("@")[0];
      const demoUser: AuthUser = {
        uid: `demo-email-user-${name}`,
        email: email,
        displayName: name.charAt(0).toUpperCase() + name.slice(1),
        phoneNumber: null,
        photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
        emailVerified: false,
      };
      setUser(demoUser);
      localStorage.setItem("sentinel_demo_user", JSON.stringify(demoUser));
    }
  };

  const loginWithPhone = async (phoneNumber: string, recaptchaId: string) => {
    setError(null);
    if (!isDemoMode && auth) {
      try {
        // Always clean up previous verifier to prevent bound detached DOM elements
        if ((window as any).recaptchaVerifier) {
          try {
            (window as any).recaptchaVerifier.clear();
          } catch (e) {
            console.warn("Failed to clear recaptcha verifier:", e);
          }
          (window as any).recaptchaVerifier = null;
        }
        const verifier = new RecaptchaVerifier(auth, recaptchaId, {
          size: "invisible",
        });
        (window as any).recaptchaVerifier = verifier;
        const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);
        return confirmationResult;
      } catch (err: any) {
        setError(err.message);
        throw err;
      }
    } else {
      // Simulate phone OTP request in demo mode
      console.log(`[Demo] Simulating OTP code delivery to: ${phoneNumber}`);
      return {
        confirm: async (code: string) => {
          if (code !== "123456" && code !== "000000") {
            throw new Error("Invalid OTP code. Try using '123456' for verification.");
          }
          const demoUser: AuthUser = {
            uid: `demo-phone-user-${phoneNumber.slice(-4)}`,
            email: null,
            displayName: `Phone User (${phoneNumber.slice(-4)})`,
            phoneNumber: phoneNumber,
            photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${phoneNumber}`,
            emailVerified: true,
          };
          setUser(demoUser);
          localStorage.setItem("sentinel_demo_user", JSON.stringify(demoUser));
        },
      };
    }
  };

  const verifyOtp = async (confirmationResult: any, code: string) => {
    setError(null);
    try {
      await confirmationResult.confirm(code);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    setError(null);
    if (!isDemoMode && auth) {
      try {
        await signOut(auth);
      } catch (err: any) {
        setError(err.message);
      }
    }
    setUser(null);
    localStorage.removeItem("sentinel_demo_user");
  };

  const updateProfile = async (displayName: string, photoURL?: string) => {
    setError(null);
    if (user) {
      try {
        if (!isDemoMode && auth && auth.currentUser) {
          await firebaseUpdateProfile(auth.currentUser, {
            displayName,
            photoURL: photoURL || auth.currentUser.photoURL,
          });
        }
        const updated = {
          ...user,
          displayName,
          photoURL: photoURL || user.photoURL,
        };
        setUser(updated);
        localStorage.setItem("sentinel_demo_user", JSON.stringify(updated));
      } catch (err: any) {
        setError(err.message);
        throw err;
      }
    }
  };

  const enableDemoMode = () => {
    setIsDemoMode(true);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode,
        error,
        setError,
        loginWithGoogle,
        loginWithEmail,
        signUpWithEmail,
        loginWithPhone,
        verifyOtp,
        logout,
        updateProfile,
        enableDemoMode,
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
