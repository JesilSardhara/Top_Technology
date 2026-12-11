import { useEffect, useState } from 'react'
import { getUserById, getUsers, updateUser } from '../../api/api'
import { setLoggedInUser } from '../../utils/auth'

function Userupdate({ user, onUserUpdated }) {
    const [name, setName] = useState(user?.name || '')
    const [email, setEmail] = useState(user?.email || '')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [fetching, setFetching] = useState(Boolean(user?.id))
    const [saving, setSaving] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [successMsg, setSuccessMsg] = useState('')

    useEffect(() => {
        if (!user?.id) return

        let ignore = false

        const loadProfile = async () => {
            setFetching(true)
            try {
                const profile = await getUserById(user.id)
                if (!ignore && profile) {
                    setName(profile.name || '')
                    setEmail(profile.email || '')
                    setPassword(String(profile.password ?? ''))
                    setErrorMsg('')
                }
            } catch {
                if (!ignore) {
                    setErrorMsg('Unable to load profile details. Please make sure JSON Server is running on port 3000.')
                }
            } finally {
                if (!ignore) {
                    setFetching(false)
                }
            }
        }

        loadProfile()

        return () => {
            ignore = true
        }
    }, [user?.id])

    const handleSave = async (e) => {
        e.preventDefault()
        setErrorMsg('')
        setSuccessMsg('')

        if (!user?.id) {
            setErrorMsg('User session not found. Please login again.')
            return
        }

        const trimmedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()

        if (!trimmedName || !normalizedEmail || !password.trim()) {
            setErrorMsg('Please fill in Name, Email, and Password.')
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailPattern.test(normalizedEmail)) {
            setErrorMsg('Please enter a valid email address.')
            return
        }

        setSaving(true)
        try {
            const existingUsers = await getUsers()
            const isDuplicateEmail = existingUsers.some(
                (item) =>
                    String(item.id) !== String(user.id) &&
                    String(item.email || '').trim().toLowerCase() === normalizedEmail
            )

            if (isDuplicateEmail) {
                setErrorMsg('This email is already used by another account.')
                return
            }

            const updatedUser = await updateUser(user.id, {
                name: trimmedName,
                email: normalizedEmail,
                password,
            })

            setName(updatedUser.name || trimmedName)
            setEmail(updatedUser.email || normalizedEmail)
            setPassword(String(updatedUser.password ?? password))
            setLoggedInUser(updatedUser)
            onUserUpdated?.(updatedUser)
            setSuccessMsg('Profile updated successfully!')
        } catch {
            setErrorMsg('Failed to update profile. Please make sure JSON Server is running on port 3000.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="card shadow-sm mt-4" style={{ maxWidth: '540px' }}>
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0 text-white">Edit Profile</h5>
            </div>
            <div className="card-body p-4">
                {fetching && (
                    <div className="text-muted small mb-3">Loading profile...</div>
                )}

                {errorMsg && (
                    <div className="alert alert-danger py-2" role="alert">
                        {errorMsg}
                    </div>
                )}

                {successMsg && (
                    <div className="alert alert-success py-2" role="alert">
                        {successMsg}
                    </div>
                )}

                <form onSubmit={handleSave} noValidate>
                    <div className="mb-3">
                        <label htmlFor="profile-name" className="form-label">Name</label>
                        <input
                            id="profile-name"
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={fetching || saving}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="profile-email" className="form-label">Email</label>
                        <input
                            id="profile-email"
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={fetching || saving}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="profile-password" className="form-label">Password</label>
                        <div className="input-group">
                            <input
                                id="profile-password"
                                type={showPassword ? 'text' : 'password'}
                                className="form-control"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={fetching || saving}
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword((prev) => !prev)}
                                disabled={fetching || saving}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary px-4"
                        disabled={fetching || saving}
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Userupdate
