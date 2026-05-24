"use client"

console.log("ADMIN LOGIN PAGE MASUK")

import Link from "next/link";
import { BASE_API_URL } from '@/global';
import { storeCookie } from "@/lib/client-cookies"
import axios from "axios"
import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"
import { ToastContainer, toast } from "react-toastify"

type responseLogin = {
  status: boolean
  message: string
  token?: string
  user?: User
}

type User = {
  email: string
  id: number
  nama_user: string
  role: string
}

const LoginPage = () => {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  const router = useRouter()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    console.log("BASE_API_URL (submit):", BASE_API_URL)

    try {
      const url = `${BASE_API_URL}/auth/login`
      console.log("FINAL URL:", url)

      const payload = JSON.stringify({ email, password })

      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data: responseLogin = response.data

      if (data.status) {
        if (data.user?.role === "admin") {

          toast(data.message, {
            containerId: "toastLogin",
            type: "success"
          })

          storeCookie("token", data.token || "")
          storeCookie("role", data.user?.role || "")

          setTimeout(() => router.replace(`/admin/dashboard`), 1000)

        } else {

          toast("Anda Bukan Admin!", {
            containerId: "toastLogin",
            type: "warning"
          })

        }
      } else {

        toast(data.message, {
          containerId: "toastLogin",
          type: "warning"
        })

      }

    } catch (error) {

      console.log(error)

      toast("Something wrong", {
        containerId: "toastLogin",
        type: "error"
      })

    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
<div className="
  absolute
  inset-0
  bg-gradient-to-br
  from-[#ffffff]
  via-[#ffffff]
  to-[#693981]
" />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/30" />

      <ToastContainer containerId="toastLogin" />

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
              ‧₊˚🖇️✩ ₊˚👤⊹♡
            </div>

            <div>

              <p className="
                mb-3
                text-sm
                uppercase
                tracking-[2px]
                text-white/70
              ">
                Welcome Back
              </p>

              <h1 className="text-2xl font-bold leading-tight">
                Manage Your Dashboard Easily 💞<br />
                
              </h1>

              <p className="
                mt-5
                text-sm
                leading-relaxed
                text-white/80
              ">
                Secure admin access with modern dashboard experience.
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
              Login
            </h1>

            <p className="
              mt-2
              mb-8
              text-sm
              text-gray-500
            ">
              Access your dashboard by entering your email and password below.
            </p>

            <form onSubmit={handleSubmit}>

              {/* EMAIL */}
              <div className="mb-5">

                <label className="
                  text-sm
                  font-medium
                  text-gray-600
                ">
                  Email
                </label>

                <input
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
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
                  placeholder="Enter your password"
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
                Login
              </button>

            </form>

            <p className="
              mt-7
              text-center
              text-sm
              text-gray-500
            ">
              Belum punya akun?{" "}

              <Link
                href="/admin/register"
                className="
                  font-semibold
                  text-[#6C3483]
                  hover:underline
                "
              >
                Register
              </Link>

            </p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage