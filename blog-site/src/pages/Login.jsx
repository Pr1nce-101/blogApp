import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Button from "../ui/Button"
import Input from "../ui/Input"
import img from "../assets/Gradient-Panel.png"

// stub until the real login exists
const login = async (email, password) => {
  await new Promise((r) => setTimeout(r, 600))
  if (password !== "password") throw new Error("bad credentials")
}

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  
  const { login } = useAuth()
  const location = useLocation()

  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(email, password)
      navigate(location.state?.from ?? (user.role === 'admin' ? '/admin' : '/community'), { replace: true })
    } catch (err) {
      setError(err.response?.data?.message ?? 'Could not reach the server. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="grid min-h-screen md:grid-cols-2">
      {/* LEFT */}
      <div className="flex flex-col justify-between px-8 py-10 sm:px-16 lg:px-28">
        <div>{/* logo goes here */}</div>

        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-forest">Sign in to your account</h1>
          <p className="mt-3 leading-relaxed text-moss">
            Sign in with the account your admin gave you.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <Input
              label="Email address"
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError("") }}
            />
            <Input
              label="Password"
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError("") }}
            />

            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign in →"}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-moss">
            Don't have an account yet? Ask your admin to create one for you.
          </p>
        </div>

        <small className="text-xs text-moss">© 2026 CompanyBlog</small>
      </div>

      {/* RIGHT */}
      <div className="relative hidden md:block">
        <img src={img} alt="" className="absolute inset-0 size-full object-cover" />
      </div>
    </main>
  )
}