import { useEffect, useState } from 'react'
import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import { getAdmins, getServices, getUsers } from '../../api/api'

function Dashboard() {
  const [admins, setAdmins] = useState([])
  const [users, setUsers] = useState([])
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    let ignore = false

    const loadDashboardData = async () => {
      setLoading(true)
      try {
        const [adminData, userData, serviceData] = await Promise.all([
          getAdmins(),
          getUsers(),
          getServices(),
        ])
        if (!ignore) {
          setAdmins(adminData)
          setUsers(userData)
          setServices(serviceData)
          setErrorMsg('')
        }
      } catch {
        if (!ignore) {
          setErrorMsg(
            'Unable to load dashboard API data. Please make sure JSON Server is running on port 7000.'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadDashboardData()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <div>
      <Aheader />
      <Apageheader title="Dashboard" name="Dashboard" />
      <div className="container py-5">
        <h1 className="mb-4">Hlw, This is Admin Dashboard</h1>

        {loading && (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading dashboard data...</span>
            </div>
          </div>
        )}

        {!loading && errorMsg && (
          <div className="alert alert-warning" role="alert">
            {errorMsg}
          </div>
        )}

        {!loading && !errorMsg && (
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card text-center p-3">
                <h5>Admins</h5>
                <h2 className="text-primary mb-0">{admins.length}</h2>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center p-3">
                <h5>Users</h5>
                <h2 className="text-primary mb-0">{users.length}</h2>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center p-3">
                <h5>Services</h5>
                <h2 className="text-primary mb-0">{services.length}</h2>
              </div>
            </div>

            <div className="col-12">
              <h4 className="mb-3">Users List</h4>
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((u) => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>{u.status}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center">
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-12">
              <h4 className="mb-3">Admins List</h4>
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.length > 0 ? (
                      admins.map((a) => (
                        <tr key={a.id}>
                          <td>{a.id}</td>
                          <td>{a.name}</td>
                          <td>{a.email}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="text-center">
                          No admins found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
