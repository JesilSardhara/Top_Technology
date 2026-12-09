import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { getUsers, registerUser } from '../../api/api'
import Header from './Header'
import Footer from './Footer'
import Pageheader from './Pageheader'
import { getLoggedInUser } from '../../utils/auth'

function Registration() {
    const navigate = useNavigate()
    const isUserLoggedIn = Boolean(getLoggedInUser())
    const redirectTimerRef = useRef(null)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [successMsg, setSuccessMsg] = useState('')

    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) {
                clearTimeout(redirectTimerRef.current)
            }
        }
    }, [])

    if (isUserLoggedIn) {
        return <Navigate to="/user" replace />
    }

    const handleRegister = async (e) => {
        e.preventDefault()
        setErrorMsg('')
        setSuccessMsg('')

        const trimmedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()

        if (!trimmedName || !normalizedEmail || !password.trim()) {
            setErrorMsg('Please fill in all fields (Name, Email, and Password).')
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailPattern.test(normalizedEmail)) {
            setErrorMsg('Please enter a valid email address.')
            return
        }

        setLoading(true)
        try {
            const existingUsers = await getUsers()
            const isDuplicateEmail = existingUsers.some(
                (item) => String(item.email || '').trim().toLowerCase() === normalizedEmail
            )

            if (isDuplicateEmail) {
                setErrorMsg('This email is already registered. Please login instead.')
                return
            }

            const nextId = String(
                existingUsers.reduce((maxId, item) => {
                    const numericId = Number(item.id)
                    return Number.isInteger(numericId) && numericId > maxId ? numericId : maxId
                }, 0) + 1
            )

            await registerUser({
                id: nextId,
                name: trimmedName,
                email: normalizedEmail,
                password,
                status: 'unblocked',
            })

            setSuccessMsg('Registration successful! Redirecting to login...')
            setName('')
            setEmail('')
            setPassword('')

            redirectTimerRef.current = setTimeout(() => {
                navigate('/ulogin', {
                    replace: true,
                    state: {
                        successMsg: 'Registration successful! Please login with your email and password.',
                    },
                })
            }, 1000)
        } catch {
            setErrorMsg('Unable to connect to server. Please make sure JSON Server is running on port 3000.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Header />
            <Pageheader title="User Registration" name="Sign Up" />
            <div className="container py-5">
                {successMsg && (
                    <div
                        className="toast show align-items-center text-bg-success border-0 position-fixed top-0 end-0 m-3 shadow"
                        role="alert"
                        aria-live="assertive"
                        aria-atomic="true"
                        style={{ zIndex: 1080 }}
                    >
                        <div className="d-flex">
                            <div className="toast-body">{successMsg}</div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                aria-label="Close"
                                onClick={() => setSuccessMsg('')}
                            />
                        </div>
                    </div>
                )}

                {errorMsg && (
                    <div
                        className="toast show align-items-center text-bg-danger border-0 position-fixed top-0 end-0 m-3 shadow"
                        role="alert"
                        aria-live="assertive"
                        aria-atomic="true"
                        style={{ zIndex: 1080 }}
                    >
                        <div className="d-flex">
                            <div className="toast-body">{errorMsg}</div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                aria-label="Close"
                                onClick={() => setErrorMsg('')}
                            />
                        </div>
                    </div>
                )}

                <div className="card p-4 mx-auto shadow" style={{ maxWidth: '400px' }}>
                    <h2 className="text-center mb-4">User Registration</h2>

                    {errorMsg && (
                        <div className="alert alert-danger py-2" role="alert">
                            {errorMsg}
                        </div>
                    )}

                    {successMsg && (
                        <div className="alert alert-success py-2" role="alert">
                            {successMsg}
                        </div>
                    )}

                    <form onSubmit={handleRegister} noValidate>
                        <div className="mb-3">
                            <label htmlFor="register-name" className="form-label">Name</label>
                            <input
                                id="register-name"
                                type="text"
                                className="form-control"
                                placeholder="Enter Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="register-email" className="form-label">Email</label>
                            <input
                                id="register-email"
                                type="email"
                                className="form-control"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="register-password" className="form-label">Password</label>
                            <input
                                id="register-password"
                                type="password"
                                className="form-control"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading || Boolean(successMsg)}
                        >
                            {loading ? 'Registering...' : 'Register'}
                        </button>
                    </form>

                    <p className="text-center mt-3 mb-0">
                        Already have an account?{' '}
                        <Link to="/ulogin" className="text-decoration-none fw-semibold">
                            Login
                        </Link>
                    </p>

                    <div className="text-center mt-2">
                        <Link to="/" className="text-decoration-none">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Registration
