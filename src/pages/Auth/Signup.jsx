import { useNavigate } from 'react-router-dom'
import { useUser } from '../../UserContext.jsx'
import { Box, Typography, TextField, Button, RadioGroup, FormControlLabel, Radio, FormControl, FormLabel } from '@mui/material'
import { useState } from 'react'

export default function Signup(){
  const navigate = useNavigate()
  const { setUser } = useUser()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes'
  })
  function handleChange(e){
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }
  function handleSubmit(e){
    e.preventDefault()
    setUser(u => ({ ...u, name: form.name, email: form.email }))
    navigate('/settings')
  }
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={600} mb={2}>Create your PopX account</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="Full Name" name="name" value={form.name} onChange={handleChange} required fullWidth placeholder="Marry Doe" />
        <TextField label="Phone number" name="phone" value={form.phone} onChange={handleChange} required fullWidth placeholder="9876543210" />
        <TextField label="Email address" name="email" value={form.email} onChange={handleChange} required fullWidth placeholder="email@example.com" />
        <TextField label="Password" name="password" value={form.password} onChange={handleChange} required fullWidth type="password" placeholder="••••••••" />
        <TextField label="Company name" name="company" value={form.company} onChange={handleChange} fullWidth placeholder="Acme Inc" />
        <FormControl component="fieldset" sx={{ mt: 1 }}>
          <FormLabel component="legend">Are you an Agency?*</FormLabel>
          <RadioGroup row name="agency" value={form.agency} onChange={handleChange}>
            <FormControlLabel value="yes" control={<Radio />} label="Yes" />
            <FormControlLabel value="no" control={<Radio />} label="No" />
          </RadioGroup>
        </FormControl>
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2, fontWeight: 600 }}>Create Account</Button>
      </Box>
    </Box>
  )
}
