import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { getUsers } from '../../api/api'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Pageheader from '../Common/Pageheader'
import { getLoggedInUser } from '../../utils/auth'

function Ulogin() {
    const navigate = useNavigate()
    const location = useLocation()
    const isUserLoggedIn = Boolean(getLoggedInUser())

    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')
    const [infoMsg, setInfoMsg] = useState(location.state?.successMsg || '')

    if (isUserLoggedIn) {
        return <Navigate to="/user" replace />
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMsg('')
        setInfoMsg('')

        const normalizedEmail = email.trim().toLowerCase()
        if (!normalizedEmail || !password.trim()) {
            setErrorMsg('Please enter both Email and Password.')
            return
        }

        setLoading(true)
        let users
        try {
            users = await getUsers()
        } catch {
            setErrorMsg('Unable to connect to server. Please make sure JSON Server is running on port 3000.')
            return
        } finally {
            setLoading(false)
        }

        const user = users.find((item) =>
            String(item.email || '').trim().toLowerCase() === normalizedEmail &&
            String(item.password ?? '') === password
        )

        if (!user) {
            setErrorMsg('Invalid Email or Password')
            return
        }

        const userStatus = String(user.status || '').trim().toLowerCase()
        if (userStatus === 'blocked' || userStatus === 'deactive' || userStatus === 'inactive') {
            setErrorMsg('Your account is deactivated. Please contact support.')
            return
        }

        const userToken = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `user-${user.id}-${Date.now()}`

        localStorage.setItem('userToken', userToken)
        localStorage.setItem(
            'user',
            JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                status: user.status,
            })
        )
        navigate('/user', { replace: true })
    }

    return (
        <div>
            <Header />
            <Pageheader title="User Login" name="User Login" />
            <div className="container py-5">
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

                {infoMsg && (
                    <div
                        className="toast show align-items-center text-bg-success border-0 position-fixed top-0 end-0 m-3 shadow"
                        role="alert"
                        aria-live="assertive"
                        aria-atomic="true"
                        style={{ zIndex: 1080 }}
                    >
                        <div className="d-flex">
                            <div className="toast-body">{infoMsg}</div>
                            <button
                                type="button"
                                className="btn-close btn-close-white me-2 m-auto"
                                aria-label="Close"
                                onClick={() => setInfoMsg('')}
                            />
                        </div>
                    </div>
                )}

                <div className="card p-4 mx-auto shadow" style={{ maxWidth: '400px' }}>
                    <h2 className="text-center mb-4">User Login</h2>

                    {infoMsg && (
                        <div className="alert alert-success py-2" role="alert">
                            {infoMsg}
                        </div>
                    )}

                    {errorMsg && (
                        <div className="alert alert-danger py-2" role="alert">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleLogin} noValidate>
                        <div className="mb-3">
                            <label htmlFor="user-email" className="form-label">Email</label>
                            <input
                                id="user-email"
                                type="email"
                                className="form-control"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="user-password" className="form-label">Password</label>
                            <input
                                id="user-password"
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
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : 'Login'}
                        </button>
                    </form>

                    <p className="text-center mt-3 mb-0">
                        Don&apos;t have an account?{' '}
                        <Link to="/register" className="text-decoration-none fw-semibold">
                            Sign Up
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

export default Ulogin
