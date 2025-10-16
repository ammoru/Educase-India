import { useNavigate } from 'react-router-dom'
import { Box, Typography, TextField, Button } from '@mui/material'
import { useState } from 'react'

export default function Login(){
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  
  function handleChange(e){
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }
  
  function handleSubmit(e){
    e.preventDefault()
    navigate('/settings')
  }
  
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={600} mb={1}>Signin to your PopX account</Typography>
        <Typography variant="body2" color="text.secondary">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</Typography>
      </Box>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField 
          label="Email Address" 
          name="email" 
          value={form.email} 
          onChange={handleChange} 
          required 
          fullWidth 
          type="email"
          placeholder="Enter email address" 
        />
        <TextField 
          label="Password" 
          name="password" 
          value={form.password} 
          onChange={handleChange} 
          required 
          fullWidth 
          type="password"
          placeholder="Enter password" 
        />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2, fontWeight: 600 }}>Login</Button>
      </Box>
    </Box>
  )
}
