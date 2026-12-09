import { useNavigate } from 'react-router-dom'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Pageheader from '../Common/Pageheader'
import { getLoggedInUser, logoutUser } from '../../utils/auth'

function User() {
    const navigate = useNavigate()
    const user = getLoggedInUser()

    const handleLogout = () => {
        logoutUser()
        navigate('/ulogin', { replace: true })
    }

    return (
        <div>
            <Header />
            <Pageheader title="User Page" name="User" />
            <div className="container py-5">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div>
                        <h1 className="mb-1">
                            Welcome, {user?.name || 'User'}
                        </h1>
                        {user?.email && (
                            <p className="text-muted mb-0">
                                Logged in as {user.email}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="btn btn-danger rounded-pill px-4 py-2"
                    >
                        Logout
                    </button>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default User
