"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Eye, EyeOff, GraduationCap, LockKeyhole, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage("Tampilan login sudah siap. Hubungkan formulir ini ke sistem autentikasi untuk masuk.")
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-slate-50 px-4 py-10">
      <main className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/70 md:min-h-[620px] md:grid-cols-2">
        <section className="relative hidden flex-col justify-between overflow-hidden bg-indigo-700 p-10 text-white md:flex">
          <div className="absolute -right-24 -top-24 size-80 rounded-full bg-indigo-500/40" />
          <div className="absolute -bottom-36 -left-20 size-96 rounded-full bg-violet-500/30" />

          <div className="relative flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-white/15">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold">Manajemen Siswa</span>
          </div>

          <div className="relative max-w-sm">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-indigo-200">
              Selamat datang kembali
            </p>
            <h1 className="text-4xl font-bold leading-tight">
              Belajar dan bertumbuh bersama.
            </h1>
            <p className="mt-5 leading-7 text-indigo-100">
              Masuk untuk melihat informasi kelas dan mengelola kegiatan belajar
              kamu.
            </p>
          </div>

          <p className="relative text-sm text-indigo-200">
            Platform pembelajaran untuk masa depan.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-sm">
            <div className="mb-8 flex items-center gap-3 md:hidden">
              <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <span className="font-semibold text-slate-900">
                Manajemen Siswa
              </span>
            </div>

            <p className="text-sm font-semibold text-indigo-700">LOGIN</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Masuk ke akunmu
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Masukkan email dan kata sandi yang sudah terdaftar.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-slate-700"
                  htmlFor="email"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <Input
                    className="h-11 rounded-xl pl-10"
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nama@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  className="mb-2 block text-sm font-medium text-slate-700"
                  htmlFor="password"
                >
                  Kata sandi
                </label>
                <div className="relative">
                  <LockKeyhole
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <Input
                    className="h-11 rounded-xl pl-10 pr-11"
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Masukkan kata sandi"
                    required
                  />
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-700"
                    type="button"
                    aria-label={
                      showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                    }
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <Button className="h-11 w-full rounded-xl bg-indigo-700 text-sm hover:bg-indigo-800">
                Masuk
              </Button>

              <p className="min-h-10 text-center text-sm leading-5 text-slate-500" aria-live="polite">
                {message}
              </p>
            </form>

            <p className="mt-5 text-center text-xs leading-5 text-slate-400">
              Belum punya akun? Minta bantuan administrator untuk mendaftar.
            </p>
            <Link
              className="mt-6 inline-block text-sm font-medium text-indigo-700 hover:text-indigo-900"
              href="/"
            >
              Kembali ke beranda
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}