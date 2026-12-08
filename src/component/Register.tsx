import { useState } from 'react'
import type { FormEvent } from 'react'

interface RegisterProps {
  onSwitch: () => void // goes back to the Login page
}

function Register({ onSwitch }: RegisterProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // stop the page from reloading

    if (!name || !email || !password) {
      setMessage('Please fill in all fields.')
      return
    }

    console.log('Register:', { name, email, password })
    setMessage(`Account created for ${name}!`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Create your account</h1>

      <label htmlFor="register-name" className="mb-2 block text-sm font-semibold text-slate-900">
        Name
      </label>
      <input
        id="register-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-[#00f565] focus:ring-2 focus:ring-[#00f565]/30"
      />

      <label htmlFor="register-email" className="mb-2 block text-sm font-semibold text-slate-900">
        Email
      </label>
      <input
        id="register-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-4 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-[#00f565] focus:ring-2 focus:ring-[#00f565]/30"
      />

      <label htmlFor="register-password" className="mb-2 block text-sm font-semibold text-slate-900">
        Password
      </label>
      <input
        id="register-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mb-5 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-[#00f565] focus:ring-2 focus:ring-[#00f565]/30"
      />

      {message && <p className="mb-4 text-sm text-slate-600">{message}</p>}

      <button
        type="submit"
        className="w-full rounded-lg bg-[#00f565] py-3 font-bold text-slate-900 hover:bg-[#00d958]"
      >
        Register Now
      </button>

      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitch}
          className="font-semibold text-[#00f565] hover:underline"
        >
          Log in
        </button>
      </p>
    </form>
  )
}

export default Register