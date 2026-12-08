import Header from '../Common/Header'
import Footer from '../Common/Footer'
import Pageheader from '../Common/Pageheader'
import { getLoggedInUser } from '../../utils/auth'

function User() {
    const user = getLoggedInUser()

    return (
        <div>
            <Header showUserName />
            <Pageheader title="User Page" name="User" />
            <div className="container py-5">
                <h1 className="mb-0">
                    Welcome, {user?.name || 'User'}
                </h1>
            </div>
            <Footer />
        </div>
    )
}

export default User
