import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { getAdmins } from '../../api/api'
import Header from '../../website/Common/Header'
import Footer from '../../website/Common/Footer'
import Pageheader from '../../website/Common/Pageheader'
import { getLoggedInAdmin } from '../../utils/auth'

function Alogin() {
    const navigate = useNavigate()
    const isAdminLoggedIn = Boolean(getLoggedInAdmin())

    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    if (isAdminLoggedIn) {
        return <Navigate to="/dash" replace />
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMsg('')
        setLoading(true)

        let admins
        try {
            admins = await getAdmins()
        } catch {
            setErrorMsg('Unable to connect to server. Please make sure JSON Server is running on port 3000.')
            return
        } finally {
            setLoading(false)
        }

        const normalizedEmail = email.trim().toLowerCase()
        const admin = admins.find((item) =>
            String(item.email || '').trim().toLowerCase() === normalizedEmail &&
            String(item.password ?? '') === password
        )

        if (admin) {
            const token = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
                ? crypto.randomUUID()
                : `admin-${admin.id}-${Date.now()}`

            localStorage.setItem('token', token)
            localStorage.setItem(
                'admin',
                JSON.stringify({ id: admin.id, name: admin.name, email: admin.email })
            )
            navigate('/dash', { replace: true })
        } else {
            setErrorMsg('Invalid Email or Password')
        }
    }

    return (
        <div>
            <Header />
            <Pageheader title="Admin Login" name="Admin Login" />
            <div className="container py-5">
                <div className="card p-4 mx-auto shadow"
                    style={{ maxWidth: '400px' }}>

                    <h2 className="text-center mb-4">
                        Admin Login
                    </h2>

                    {errorMsg && (
                        <div className="alert alert-danger py-2" role="alert">
                            {errorMsg}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div className="mb-3">
                            <label htmlFor="admin-email" className="form-label">Email</label>
                            <input
                                id="admin-email"
                                type="email"
                                className="form-control"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="admin-password" className="form-label">Password</label>
                            <input
                                id="admin-password"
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

                    <div className="text-center mt-3">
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

export default Alogin
