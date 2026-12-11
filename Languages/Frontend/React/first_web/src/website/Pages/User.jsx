import { useState } from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Pageheader from '../Common/Pageheader'
import Userupdate from './Userupdate'
import { getLoggedInUser } from '../../utils/auth'

function User() {
    const [user, setUser] = useState(() => getLoggedInUser())

    const handleUserUpdated = (updatedUser) => {
        setUser(getLoggedInUser() || updatedUser)
    }

    return (
        <div>
            <Header />
            <Pageheader title="User Page" name="User" />
            <div className="container py-5">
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
                <Userupdate user={user} onUserUpdated={handleUserUpdated} />
            </div>
            <Footer />
        </div>
    )
}

export default User
