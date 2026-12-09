import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import { deleteService, getServices, updateService } from '../../api/api'

function ServicesManage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [selectedService, setSelectedService] = useState(null)
  const [editingService, setEditingService] = useState(null)

  useEffect(() => {
    let ignore = false

    const fetchdata = async () => {
      setLoading(true)
      try {
        const data = await getServices()
        if (!ignore) {
          setServices(data)
          setErrorMsg('')
        }
      } catch {
        if (!ignore) {
          setErrorMsg(
            'Unable to load services. Please make sure the JSON server is running on port 3000 (npm run start).'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchdata()

    return () => {
      ignore = true
    }
  }, [])

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return
    try {
      await deleteService(item.id)
      setServices((prev) => prev.filter((s) => s.id !== item.id))
      if (selectedService?.id === item.id) setSelectedService(null)
      if (editingService?.id === item.id) setEditingService(null)
    } catch {
      setErrorMsg('Failed to delete service. Please check JSON Server.')
    }
  }

  const handleEditSave = async (e) => {
    e.preventDefault()
    if (!editingService) return
    try {
      const updated = await updateService(editingService.id, editingService)
      setServices((prev) =>
        prev.map((s) => (s.id === editingService.id ? updated : s))
      )
      setEditingService(null)
    } catch {
      setErrorMsg('Failed to update service. Please check JSON Server.')
    }
  }

  return (
    <div>
      <Aheader />
      <Apageheader title="Service Managements" name="Service Managements" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {loading && (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading services...</span>
                </div>
              </div>
            )}

            {!loading && errorMsg && (
              <div className="alert alert-warning" role="alert">
                {errorMsg}
              </div>
            )}

            {!loading && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4 className="mb-0">Services</h4>
                  <Link to="/serviceadd" className="btn btn-primary btn-sm">
                    Add Service
                  </Link>
                </div>
                <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr className="text-secondary">
                      <th scope="col">#Id</th>
                      <th scope="col">Image</th>
                      <th scope="col">Name</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.length > 0 ? (
                      services.map((item) => (
                        <tr key={item.id}>
                          <th scope="row" className="text-secondary">
                            {item.id}
                          </th>
                          <td>
                            <img
                              src={item.img || '/img/service-1.jpg'}
                              alt={item.name}
                              style={{
                                width: 80,
                                height: 55,
                                objectFit: 'cover',
                                borderRadius: 6,
                              }}
                              onError={(e) => {
                                e.currentTarget.onerror = null
                                e.currentTarget.src = '/img/service-1.jpg'
                              }}
                            />
                          </td>
                          <td>{item.name}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-info text-white btn-sm me-2"
                              onClick={() => {
                                setEditingService(null)
                                setSelectedService(item)
                              }}
                            >
                              View
                            </button>
                            <button
                              type="button"
                              className="btn btn-success btn-sm me-2"
                              onClick={() => {
                                setSelectedService(null)
                                setEditingService({ ...item })
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(item)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center py-4">
                          No services found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                </div>
              </div>
            )}

            {selectedService && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Service Details ${selectedService.name}`}
                onClick={() => setSelectedService(null)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  zIndex: 1050,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1rem',
                }}
              >
                <div
                  className="bg-white rounded-3 shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: '100%',
                    maxWidth: 420,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    className="btn-close bg-white rounded-circle p-2 shadow-sm"
                    aria-label="Close"
                    onClick={() => setSelectedService(null)}
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      zIndex: 3,
                      opacity: 0.9,
                    }}
                  />
                  <img
                    src={selectedService.img || '/img/service-1.jpg'}
                    alt={selectedService.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = '/img/service-1.jpg'
                    }}
                    style={{
                      width: '100%',
                      height: 240,
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    className="bg-primary text-white text-center rounded-3 py-3 px-4 mx-auto shadow-sm"
                    style={{
                      width: '80%',
                      marginTop: '-28px',
                      position: 'relative',
                      zIndex: 2,
                    }}
                  >
                    <h4 className="text-white mb-0">{selectedService.name}</h4>
                  </div>
                  <div
                    className="p-4 text-center text-muted"
                    style={{
                      minHeight: 110,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <p className="mb-0">{selectedService.desc}</p>
                  </div>
                </div>
              </div>
            )}

            {editingService && (
              <div className="card mt-4 border-success">
                <div className="card-header d-flex justify-content-between align-items-center bg-success text-white">
                  <span>Edit Service (#{editingService.id})</span>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    aria-label="Close"
                    onClick={() => setEditingService(null)}
                  />
                </div>
                <form className="card-body" onSubmit={handleEditSave}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingService.name}
                      onChange={(e) =>
                        setEditingService({ ...editingService, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editingService.img}
                      onChange={(e) =>
                        setEditingService({ ...editingService, img: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows={2}
                      value={editingService.desc}
                      onChange={(e) =>
                        setEditingService({ ...editingService, desc: e.target.value })
                      }
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success me-2">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setEditingService(null)}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServicesManage
