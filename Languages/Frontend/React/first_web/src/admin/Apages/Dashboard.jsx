import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import UsersTable from '../Acoman/UsersTable'
import { getLoggedInAdmin } from '../../utils/auth'

function Dashboard() {
  const admin = getLoggedInAdmin()

  return (
    <div>
      <Aheader />
      <Apageheader title="Dashboard" name="Dashboard" />
      <div className="container py-4">
        <div>
          <h1 className="mb-1">Hlw, This is Admin Dashboard</h1>
          {admin?.email && (
            <p className="text-muted mb-0">
              Logged in as <strong>{admin.name}</strong> ({admin.email})
            </p>
          )}
        </div>
        <UsersTable />
      </div>
    </div>
  )
}

export default Dashboard
