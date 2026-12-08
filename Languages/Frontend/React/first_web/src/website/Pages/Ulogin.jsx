import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useApi from '../../customData/useApi'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Pageheader from '../Common/Pageheader'

function Ulogin() {
    const navigate = useNavigate()
    const isUserLoggedIn = Boolean(localStorage.getItem('userToken'))

    const { fetchdata, loading } = useApi(
        'http://localhost:7000/user'
    )

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    if (isUserLoggedIn) {
        return <Navigate to="/user" replace />
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setErrorMsg('')

        const users = await fetchdata()
        if (!Array.isArray(users)) {
            setErrorMsg('Unable to connect to server. Please make sure JSON Server is running on port 7000.')
            return
        }

        const user = users.find((item) =>
            item.email === email.trim() &&
            item.password === password
        )

        if (!user) {
            setErrorMsg('Invalid Email or Password')
            return
        }

        if (user.status === 'blocked') {
            setErrorMsg('Your account is blocked. Please contact support.')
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
                <div className="card p-4 mx-auto shadow" style={{ maxWidth: '400px' }}>
                    <h2 className="text-center mb-4">User Login</h2>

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
            <Footer />
        </div>
    )
}

export default Ulogin
