import { useState, useEffect, useRef } from 'react'
import { Alert, Snackbar } from '@mui/material'

import './App.css'
import UsersTable from './components/UsersTable.jsx'
import Form from './components/Form.jsx'

function App () {
  const [users, setUsers] = useState([])
  const [usersAnalytics, setUsersAnalytics] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [saveUserInProgress, setSaveUserInProgress] = useState(false)
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [severity, setSeverity] = useState('error')

  useEffect(() => {
    getUsers()
    getUsersAnalytics()
  }, [])

  const ref = useRef(null)

  function openAlert (message, severity = 'error') {
    setOpen(true)
    setMessage(message)
    setSeverity(severity)
  }

  async function getUsers () {
    setIsLoading(true)
    try {
      const response = await fetch('http://localhost:3000/api')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  async function getUsersAnalytics () {
    try {
      const response = await fetch('http://localhost:3000/api/analytics')
      const data = await response.json()
      setUsersAnalytics(data)
    } catch (error) {
      console.error(error)
    }
  }

  async function saveUser (user) {
    setSaveUserInProgress(true)
    try {
      const response = await fetch('http://localhost:3000/api', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      })
      const data = await response.json()
      if (data.error) {
        throw new Error(data.error)
      }
      openAlert('User created successfully', 'success')
      ref.current.reset()
      getUsers()
      getUsersAnalytics()
    } catch (error) {
      const message =
        error.message ===
        'duplicate key value violates unique constraint "users_email_key"'
          ? 'Email already exists'
          : error.message
      openAlert(message)
    } finally {
      setSaveUserInProgress(false)
    }
  }

  return (
    <>
      <Form save={saveUser} ref={ref} saveInProgress={saveUserInProgress} />
      <UsersTable
        rows={users}
        isLoading={isLoading}
        analytics={usersAnalytics}
      />
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={severity}>{message}</Alert>
      </Snackbar>
    </>
  )
}

export default App
