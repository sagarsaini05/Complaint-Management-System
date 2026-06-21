"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { sendEmailVerification, reload } from "firebase/auth";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { Mail, RefreshCw, LogOut } from "lucide-react";
import { logout } from "@/lib/firebase/auth";

export default function VerifyEmailPage() {
  const [isResending, setIsResending] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkVerification = setInterval(async () => {
      if (auth.currentUser) {
        await reload(auth.currentUser);
        if (auth.currentUser.emailVerified) {
          toast.success("Email verified!");
          clearInterval(checkVerification);
          router.push("/student/dashboard");
        }
      }
    }, 5000);

    return () => clearInterval(checkVerification);
  }, [router]);

  const handleResend = async () => {
    if (!auth.currentUser) return;
    setIsResending(true);
    try {
      await sendEmailVerification(auth.currentUser);
      toast.success("Verification email sent!");
    } catch (error: any) {
      toast.error(error.message || "Failed to resend email");
    } finally {
      setIsResending(false);
    }
  };

  const handleManualCheck = async () => {
    if (!auth.currentUser) return;
    setIsChecking(true);
    try {
      await reload(auth.currentUser);
      if (auth.currentUser.emailVerified) {
        toast.success("Email verified!");
        router.push("/student/dashboard");
      } else {
        toast.error("Email not verified yet. Please check your inbox.");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to check status");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-dseu-light p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center p-6 bg-dseu-light rounded-full text-dseu-primary mb-8 animate-bounce">
          <Mail size={48} />
        </div>
        
        <h2 className="text-3xl font-bold font-heading text-dseu-primary mb-4">Verify Your Email</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          We&apos;ve sent a verification link to your email address. 
          Please click the link in the email to activate your student account.
        </p>

        <div className="space-y-4">
          <Button 
            fullWidth 
            onClick={handleManualCheck}
            isLoading={isChecking}
          >
            I&apos;ve verified, continue
          </Button>
          
          <Button 
            variant="outline" 
            fullWidth 
            onClick={handleResend}
            isLoading={isResending}
            disabled={isChecking}
          >
            <RefreshCw size={18} className="mr-2" />
            Resend Email
          </Button>
          
          <Button 
            variant="ghost" 
            fullWidth 
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="text-dseu-danger"
          >
            <LogOut size={18} className="mr-2" />
            Use different account
          </Button>
        </div>

        <p className="mt-8 text-xs text-gray-400">
          Didn&apos;t receive anything? Check your spam folder or try resending.
        </p>
      </div>
    </div>
  );
}
