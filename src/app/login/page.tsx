"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";
import { isFirebaseConfigured } from "@/utils/firebase";
import { Mail, Lock, Phone, ShieldAlert, Sparkles, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { user, loginWithGoogle, loginWithEmail, loginWithPhone, isDemoMode, error, setError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  
  const [authMethod, setAuthMethod] = useState<"email" | "phone">("email");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await loginWithGoogle();
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError(null);
    try {
      await loginWithEmail(email, password);
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setLoading(true);
    setError(null);
    try {
      const result = await loginWithPhone(phoneNumber, "recaptcha-container");
      setConfirmationResult(result);
      setOtpSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || !confirmationResult) return;
    setLoading(true);
    setError(null);
    try {
      await confirmationResult.confirm(otpCode);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid verification code.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent-green/5 blur-[120px] pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to landing
        </Link>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <Logo className="justify-center" iconSize={40} />
          <h2 className="mt-6 text-3xl font-extrabold text-white">Sign In</h2>
          <p className="mt-2 text-xs text-gray-400">
            Securely access your autonomous wallet context
          </p>
        </div>

        {/* Demo mode indicator */}
        {!isFirebaseConfigured && (
          <div className="bg-accent-green/5 border border-accent-green/20 rounded-2xl p-4 text-xs space-y-2 text-gray-300">
            <div className="flex items-center gap-2 text-accent-green font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Auth Sandbox Active
            </div>
            <p>
              Firebase credentials are not configured. You can log in instantly with <b>any email</b> or use a phone number with code <b>123456</b>.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
          {/* Method selector */}
          <div className="flex bg-black/40 p-1 rounded-full border border-white/5">
            <button
              onClick={() => {
                setAuthMethod("email");
                setError(null);
                setOtpSent(false);
              }}
              className={`flex-1 text-center py-2 rounded-full text-xs font-semibold transition-all ${
                authMethod === "email" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Email & Password
            </button>
            <button
              onClick={() => {
                setAuthMethod("phone");
                setError(null);
              }}
              className={`flex-1 text-center py-2 rounded-full text-xs font-semibold transition-all ${
                authMethod === "phone" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Phone OTP SMS
            </button>
          </div>

          {authMethod === "email" ? (
            /* Email Login Form */
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                    placeholder="name@domain.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Password</label>
                  <a href="#" className="text-[10px] text-accent-green hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm disabled:opacity-50"
              >
                {loading ? "Authenticating..." : "Sign In with Email"}
              </button>
            </form>
          ) : (
            /* Phone OTP Login Form */
            <div className="space-y-4">
              <div id="recaptcha-container"></div>
              {!otpSent ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Verification SMS"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOtpVerify} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Enter 6-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl py-3 text-center tracking-[1em] text-lg font-bold text-accent-green focus:outline-none focus:border-accent-green/50"
                      placeholder="000000"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Sent to {phoneNumber}</span>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-accent-green hover:underline"
                    >
                      Change Number
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-accent-green text-black font-bold py-3 rounded-xl hover:opacity-90 transition-colors text-sm disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Confirm OTP Code"}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-white/5"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-[10px] uppercase font-semibold">or continue with</span>
            <div className="flex-grow border-t border-white/5"></div>
          </div>

          {/* Google Auth Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 transition-colors text-sm disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.253-3.133C18.29 1.844 15.564 1 12.24 1 5.922 1 1 5.922 1 12s4.922 11 11.24 11c6.598 0 10.97-4.639 10.97-11.16 0-.75-.08-1.32-.178-1.84H12.24z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>

        <p className="text-center text-xs text-gray-400">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-accent-green hover:underline font-semibold">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
