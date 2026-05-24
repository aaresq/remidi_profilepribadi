"use client";

import { BASE_API_URL } from "@/global";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const RegisterPage = () => {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const url = `${BASE_API_URL}/admins/`;

      const payload = JSON.stringify({
        name,
        phone,
        username,
        password,
      });

      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          "app-key": "948f791994e92c42a7457f8bd4b6db0e0cf04215",
        },
      });

      const data = response.data as {
        success: boolean;
        message: string;
      };

      if (data.success) {

        toast(data.message, {
          containerId: "toastRegister",
          type: "success",
        });

        setTimeout(() => router.replace("/admin/login"), 1000);

      } else {

        toast(data.message, {
          containerId: "toastRegister",
          type: "warning",
        });

      }

    } catch (error) {

      console.log(error);

      toast("Something wrong", {
        containerId: "toastRegister",
        type: "error",
      });

    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-contain bg-repeat blur-[3px]"
        style={{
          backgroundImage: "url('/backgroundd.png')",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/30" />

      <ToastContainer containerId="toastRegister" />

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">

        <div className="
          flex
          w-full
          max-w-5xl
          overflow-hidden
          rounded-3xl
          border
          border-white/20
          bg-white/10
          backdrop-blur-xl
          shadow-2xl
        ">

          {/* LEFT SIDE */}
          <div className="
            hidden
            md:flex
            w-1/2
            flex-col
            justify-between
            p-10
            bg-gradient-to-br
            from-[#5DADE2]/80
            via-[#7FB3D5]/70
            to-[#6C3483]/80
            text-white
          ">

            <div className="text-2xl font-black tracking-widest">
              ✦₊˚🦋⋆｡˚✩
            </div>

            <div>

              <p className="
                mb-3
                text-sm
                uppercase
                tracking-[2px]
                text-white/70
              ">
                Join Us
              </p>

              <h1 className="text-2xl font-bold leading-tight">
                Create Your Admin Account 💞
              </h1>

              <p className="
                mt-5
                text-sm
                leading-relaxed
                text-white/80
              ">
                Register now and start managing your dashboard easily.
              </p>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="
            w-full
            md:w-1/2
            bg-white/90
            p-8
            md:p-10
          ">

            <h1 className="
              text-3xl
              font-bold
              text-[#6C3483]
            ">
              Register
            </h1>

            <p className="
              mt-2
              mb-8
              text-sm
              text-gray-500
            ">
              Create your admin account below.
            </p>

            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <div className="mb-4">

                <label className="
                  text-sm
                  font-medium
                  text-gray-600
                ">
                  Name
                </label>

                <input
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    bg-white/80
                    p-3
                    outline-none
                    transition
                    focus:border-[#5DADE2]
                    focus:ring-4
                    focus:ring-[#5DADE2]/30
                  "
                />
              </div>

              {/* PHONE */}
              <div className="mb-4">

                <label className="
                  text-sm
                  font-medium
                  text-gray-600
                ">
                  Phone
                </label>

                <input
                  type="text"
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone"
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    bg-white/80
                    p-3
                    outline-none
                    transition
                    focus:border-[#5DADE2]
                    focus:ring-4
                    focus:ring-[#5DADE2]/30
                  "
                />
              </div>

              {/* USERNAME */}
              <div className="mb-4">

                <label className="
                  text-sm
                  font-medium
                  text-gray-600
                ">
                  Username
                </label>

                <input
                  type="text"
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    bg-white/80
                    p-3
                    outline-none
                    transition
                    focus:border-[#5DADE2]
                    focus:ring-4
                    focus:ring-[#5DADE2]/30
                  "
                />
              </div>

              {/* PASSWORD */}
              <div className="mb-7">

                <label className="
                  text-sm
                  font-medium
                  text-gray-600
                ">
                  Password
                </label>

                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="
                    mt-2
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    bg-white/80
                    p-3
                    outline-none
                    transition
                    focus:border-[#6C3483]
                    focus:ring-4
                    focus:ring-[#6C3483]/20
                  "
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="
                  w-full
                  rounded-xl
                  bg-gradient-to-r
                  from-[#5DADE2]
                  to-[#6C3483]
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition
                  hover:scale-[1.02]
                  hover:opacity-90
                "
              >
                Register
              </button>

            </form>

            <p className="
              mt-7
              text-center
              text-sm
              text-gray-500
            ">
              Sudah punya akun?{" "}

              <Link
                href="/admin/login"
                className="
                  font-semibold
                  text-[#6C3483]
                  hover:underline
                "
              >
                Login
              </Link>

            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;