import { useNavigate } from 'react-router-dom'
import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import { getLoggedInAdmin, logoutAdmin } from '../../utils/auth'

function Dashboard() {
  const navigate = useNavigate()
  const admin = getLoggedInAdmin()

  const handleLogout = () => {
    logoutAdmin()
    navigate('/alogin', { replace: true })
  }

  return (
    <div>
      <Aheader />
      <Apageheader title="Dashboard" name="Dashboard" />
      <div className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <h1 className="mb-1">Hlw, This is Admin Dashboard</h1>
            {admin?.email && (
              <p className="text-muted mb-0">
                Logged in as <strong>{admin.name}</strong> ({admin.email})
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
    </div>
  )
}

export default Dashboard
