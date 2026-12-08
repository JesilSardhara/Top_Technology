import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useApi from '../../customData/useApi'

function Alogin() {
    const navigate = useNavigate()
    const isAdminLoggedIn = Boolean(localStorage.getItem('token'))

    const { fetchdata, loading } = useApi(
        'http://localhost:7000/admin'
    )

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    if (isAdminLoggedIn) {
        return <Navigate to="/dash" replace />
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMsg('')

        const admins = await fetchdata()
        if (!Array.isArray(admins)) {
            setErrorMsg('Unable to connect to server. Please make sure JSON Server is running on port 7000.')
            return
        }

        const admin = admins.find((item) =>
            item.email === email.trim() &&
            item.password === password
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
        <div className="container mt-5 py-5">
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

                    <input
                        type="email"
                        className="form-control mb-3"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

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
    )
}

export default Alogin
