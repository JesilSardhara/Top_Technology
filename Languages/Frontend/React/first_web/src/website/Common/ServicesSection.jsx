import { useEffect, useState } from 'react'
import { getServices } from '../../api/api'

function ServicesSection({ paddingClass = 'py-5' }) {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    let ignore = false

    const loadServices = async () => {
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
            'Unable to load services from API (http://localhost:7000/services). Please make sure JSON Server is running on port 7000.'
          )
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadServices()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <div className={`container-fluid service overflow-hidden ${paddingClass}`}>
      <div className="container py-5">
        <div className="section-title text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
          <div className="sub-style">
            <h5 className="sub-title text-primary px-3">Visa Categories</h5>
          </div>
          <h1 className="display-5 mb-4">Enabling Your Immigration Successfully</h1>
          <p className="mb-0">
            Explore our visa categories loaded directly from the backend API.
          </p>
        </div>

        {loading && (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading services...</span>
            </div>
            <p className="mt-2 mb-0 text-muted">Loading services...</p>
          </div>
        )}

        {!loading && errorMsg && (
          <div className="alert alert-warning text-center" role="alert">
            {errorMsg}
          </div>
        )}

        {!loading && !errorMsg && services.length === 0 && (
          <div className="alert alert-info text-center" role="alert">
            No services available in the database.
          </div>
        )}

        {!loading && !errorMsg && services.length > 0 && (
          <div className="row g-4">
            {services.map((item) => (
              <div key={item.id} className="col-lg-6 col-xl-4">
                <div className="service-item">
                  <div className="service-inner">
                    <div className="service-img">
                      <img
                        src={item.img || '/img/service-1.jpg'}
                        className="img-fluid w-100 rounded"
                        alt={item.name}
                        style={{ height: 260, objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = '/img/service-1.jpg'
                        }}
                      />
                    </div>
                    <div className="service-title">
                      <div className="service-title-name">
                        <div className="bg-primary text-center rounded p-3 mx-5 mb-4">
                          <a href="#services" className="h4 text-white mb-0">
                            {item.name}
                          </a>
                        </div>
                        <a
                          className="btn bg-light text-secondary rounded-pill py-3 px-5 mb-4"
                          href="#services"
                        >
                          Explore More
                        </a>
                      </div>
                      <div className="service-content pb-4">
                        <a href="#services">
                          <h4 className="text-white mb-4 py-3">{item.name}</h4>
                        </a>
                        <div className="px-4">
                          <p className="mb-4">{item.desc}</p>
                          <a
                            className="btn btn-primary border-secondary rounded-pill text-white py-3 px-5"
                            href="#services"
                          >
                            Explore More
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ServicesSection
