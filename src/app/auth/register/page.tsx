import Link from "next/link"

export default function RegisterPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg shadow-slate-200/70">
        <h1 className="text-2xl font-bold text-slate-900">
          Pendaftaran belum tersedia
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Silakan hubungi administrator untuk membuat akun.
        </p>
        <Link
          className="mt-6 inline-block font-medium text-indigo-700 hover:text-indigo-900"
          href="/auth/login"
        >
          Kembali ke login
        </Link>
      </div>
    </main>
  )
}