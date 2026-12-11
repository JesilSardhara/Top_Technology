import { useEffect, useState } from 'react'
import { getUsers, updateUser } from '../../api/api'

function isUserActive(status) {
  const normalized = String(status || '').trim().toLowerCase()
  return normalized !== 'deactive' && normalized !== 'blocked' && normalized !== 'inactive'
}

function UsersTable() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    let ignore = false

    const fetchUsers = async () => {
      setLoading(true)
      try {
        const data = await getUsers()
        if (!ignore) {
          setUsers(data)
          setErrorMsg('')
        }
      } catch {
        if (!ignore) {
          setErrorMsg(
            'Unable to load users. Please make sure JSON Server is running on port 3000.'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => {
      ignore = true
    }
  }, [])

  const handleToggleStatus = async (item) => {
    const currentlyActive = isUserActive(item.status)
    const nextStatus = currentlyActive ? 'deactive' : 'active'

    setUpdatingId(item.id)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      const updated = await updateUser(item.id, { status: nextStatus })
      setUsers((prev) =>
        prev.map((u) => (String(u.id) === String(item.id) ? updated : u))
      )
      setSuccessMsg(
        `${item.name} is now ${nextStatus === 'active' ? 'Active' : 'Deactive'}.`
      )
    } catch {
      setErrorMsg('Failed to update user status. Please check JSON Server.')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="mt-3">
      <h4 className="mb-3">Users Management</h4>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading users...</span>
          </div>
        </div>
      )}

      {!loading && errorMsg && (
        <div className="alert alert-danger py-2" role="alert">
          {errorMsg}
        </div>
      )}

      {!loading && successMsg && (
        <div className="alert alert-success py-2" role="alert">
          {successMsg}
        </div>
      )}

      {!loading && (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr className="text-secondary">
                <th scope="col">#Id</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((item) => {
                  const active = isUserActive(item.status)
                  const isUpdating = String(updatingId) === String(item.id)

                  return (
                    <tr key={item.id}>
                      <th scope="row" className="text-secondary">
                        {item.id}
                      </th>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>
                        <span
                          className={`badge ${active ? 'bg-success' : 'bg-danger'}`}
                        >
                          {active ? 'Active' : 'Deactive'}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`btn btn-sm ${active ? 'btn-danger' : 'btn-success'}`}
                          onClick={() => handleToggleStatus(item)}
                          disabled={isUpdating}
                        >
                          {isUpdating
                            ? 'Updating...'
                            : active
                              ? 'Deactive'
                              : 'Active'}
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default UsersTable
