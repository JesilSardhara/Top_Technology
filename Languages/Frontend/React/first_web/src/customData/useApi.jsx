import axios from 'axios'
import { useState } from 'react'

function useApi(api) {
    const [data, setdata] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const fetchdata = async () => {
        setLoading(true)
        setError('')

        try {
            const res = await axios.get(api)
            setdata(res.data)
            return res.data
        } catch (err) {
            console.error('API data not found:', err)
            setError('Unable to reach server. Please make sure JSON Server is running on port 7000.')
            return null
        } finally {
            setLoading(false)
        }
    }

    return { data, fetchdata, loading, error }
}

export default useApi
