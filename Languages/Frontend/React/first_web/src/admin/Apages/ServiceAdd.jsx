import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import { addService } from '../../api/api'

function ServiceAdd() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    img: '',
    desc: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg('')
    setSuccessMsg('')
    try {
      await addService({
        name: formData.name.trim(),
        img: formData.img.trim(),
        desc: formData.desc.trim(),
      })
      setSuccessMsg('Service added successfully!')
      setFormData({ name: '', img: '', desc: '' })
      navigate('/servicemange')
    } catch {
      setErrorMsg(
        'Failed to add service. Please make sure JSON Server is running on port 3000.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <Aheader />
      <Apageheader title="Add Service" name="Add Service" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0 text-white">Add New Service</h4>
              </div>
              <div className="card-body p-4">
                {errorMsg && (
                  <div className="alert alert-danger" role="alert">
                    {errorMsg}
                  </div>
                )}
                {successMsg && (
                  <div className="alert alert-success" role="alert">
                    {successMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="service-name" className="form-label">
                      Service Name
                    </label>
                    <input
                      id="service-name"
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter service name (e.g. Tourist Visa)"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="service-img" className="form-label">
                      Image URL
                    </label>
                    <input
                      id="service-img"
                      type="url"
                      name="img"
                      className="form-control"
                      placeholder="https://example.com/image.jpg"
                      value={formData.img}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="service-desc" className="form-label">
                      Description
                    </label>
                    <textarea
                      id="service-desc"
                      name="desc"
                      className="form-control"
                      rows={3}
                      placeholder="Enter service description"
                      value={formData.desc}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary px-4"
                      disabled={submitting}
                    >
                      {submitting ? 'Adding...' : 'Add Service'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary px-4"
                      onClick={() => navigate('/servicemange')}
                    >
                      Back to Manage
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceAdd
