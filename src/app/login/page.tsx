
import Link from 'next/link'
import { login, signup } from '../auth/actions'

export default async function LoginPage(props: {
    searchParams: Promise<{ message: string }>
}) {
    const searchParams = await props.searchParams;

    return (
        <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2 mx-auto min-h-screen bg-orange-50">
            <Link
                href="/"
                className="absolute left-8 top-8 py-2 px-4 rounded-md no-underline text-foreground bg-white hover:bg-gray-100 flex items-center group text-sm shadow-sm"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1"
                >
                    <polyline points="15 18 9 12 15 6" />
                </svg>
                Back
            </Link>

            <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">

                <div className="flex flex-col gap-4 bg-white p-8 rounded-2xl shadow-xl border-4 border-orange-200">
                    <h1 className="text-3xl font-bold mb-4 text-center text-orange-600 font-comic">Kindergarten Login</h1>

                    <label className="text-md" htmlFor="email">
                        Email
                    </label>
                    <input
                        className="rounded-md px-4 py-2 bg-inherit border mb-6 focus:ring-2 focus:ring-orange-400 outline-none"
                        name="email"
                        placeholder="you@example.com"
                        required
                    />

                    <label className="text-md" htmlFor="password">
                        Password
                    </label>
                    <input
                        className="rounded-md px-4 py-2 bg-inherit border mb-6 focus:ring-2 focus:ring-orange-400 outline-none"
                        type="password"
                        name="password"
                        placeholder="••••••••"
                        required
                    />

                    <button
                        formAction={login}
                        className="bg-orange-500 rounded-md px-4 py-2 text-white mb-2 shadow-lg hover:bg-orange-600 transition-colors font-bold"
                    >
                        Sign In
                    </button>
                    <button
                        formAction={signup}
                        className="border border-orange-500 text-orange-600 rounded-md px-4 py-2 hover:bg-orange-50 transition-colors font-bold"
                    >
                        Sign Up
                    </button>

                    {searchParams?.message && (
                        <p className="mt-4 p-4 bg-red-100 text-red-700 text-center rounded-md">
                            {searchParams.message}
                        </p>
                    )}
                </div>
            </form>
        </div>
    )
}
