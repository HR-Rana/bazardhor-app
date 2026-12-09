"use client";

import { authClient } from "@/app/lib/auth-client";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import React from "react";

export default function RegistrationPage() {
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      toast.error("পাসওয়ার্ড দুটি মিলছে না");
      return;
    }

    try {
      const result = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (result.error) {
        toast.error(result.error.message || "User create failed!");
        return;
      }

      if (!result.data) {
        toast.error("User create failed!");
        return;
      }

      toast.success("User created successfully!");
      router.push("/");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong!",
      );
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/profile",
      });

      if (error) {
        toast.error(error.message || "Google login failed!");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong!",
      );
    }
  };

  const handleGithubLogin = async () => {
    try {
      const { error } = await authClient.signIn.social({
        provider: "github",
        callbackURL: "/profile",
      });

      if (error) {
        toast.error(error.message || "GitHub login failed!");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong!",
      );
    }
  };

  return (
    <main>
      <div className="page-title w-1/2 mx-auto text-center mt-10">
        <h3 className="text-2xl font-bold">অ্যাকাউন্ট তৈরি করুন</h3>
        <p className="text-md font-semibold text-gray-500 mt-2">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      <div className="form-div-container w-full lg:w-1/3 mx-auto bg-white shadow-sm shadow-gray-600 my-10 rounded-2xl py-10 text-black px-7">
        <Form
          className="flex w-full flex-col text-black gap-8"
          onSubmit={onSubmit}
        >
          <TextField isRequired name="name" type="text">
            <Label className="text-black text-lg">নাম</Label>
            <Input className="text-lg" placeholder="যেমন: রহিম উদ্দিন" />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }
              return null;
            }}
          >
            <Label className="text-black text-lg">ইমেইল</Label>
            <Input className="text-lg" placeholder="you@example.com" />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }
              return null;
            }}
          >
            <Label className="text-black text-lg">পাসওয়ার্ড</Label>
            <Input className="text-lg" placeholder="কমপক্ষে ৮ অক্ষর" />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            minLength={8}
            name="confirmPassword"
            type="password"
          >
            <Label className="text-black text-lg">
              পাসওয়ার্ড নিশ্চিত করুন
            </Label>
            <Input className="text-lg" placeholder="আবার লিখুন" />
            <FieldError />
          </TextField>

          <div className="flex gap-2">
            <Button
              type="submit"
              className="min-w-full rounded-sm text-lg font-bold py-7 text-center bg-green-700"
            >
              অ্যাকাউন্ট তৈরি করুন
            </Button>
          </div>
        </Form>

        <div className="or border-t-[1px] my-7 border-gray-300 relative">
          <p className="absolute -top-5 left-[40%] bg-white rounded-full p-3">
            অথবা
          </p>
        </div>

        <div className="others-option text-center">
          <div className="block gap-2 md:flex md:gap-2 mx-auto justify-center my-5">
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              className="bg-transparent rounded-lg text-black border-[1px] border-gray-500 font-semibold"
            >
              Google দিয়ে চালিয়ে যান
            </Button>

            <Button
              type="button"
              onClick={handleGithubLogin}
              className="bg-transparent rounded-lg text-black border-[1px] border-gray-500 font-semibold"
            >
              GitHub দিয়ে চালিয়ে যান
            </Button>
          </div>

          <p className="text-center">
            অ্যাকাউন্ট আছে?{" "}
            <Link href="/login" className="font-semibold text-green-600">
              সাইন ইন করুন
            </Link>
          </p>
        </div>
      </div>

      <div className="homepage-link my-8 flex justify-center font-semibold text-gray-500">
        <Link href="/">← হোম পেজে ফিরে যান</Link>
      </div>
    </main>
  );
}
