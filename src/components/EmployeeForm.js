import React, {useState, useEffect} from 'react'
import { Box, TextField, Button, Grid, MenuItem } from '@mui/material'

export default function EmployeeForm({initial={}, countries=[], onCancel, onSave}){
  const [form, setForm] = useState({name:'', email:'', mobile:'', country:'', state:'', district:'', ...initial})
  const [errors, setErrors] = useState({})

  useEffect(()=> setForm(f=>({...f, ...initial})), [initial])

  const validate = ()=>{
    const e = {}
    if(!form.name) e.name='Required'
    if(!form.email) e.email='Required'
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email='Invalid email'
    if(!form.mobile) e.mobile='Required'
    else if(form.mobile.length < 6) e.mobile='Too short'
    if(!form.country) e.country='Required'
    setErrors(e)
    return Object.keys(e).length===0
  }

  const handleChange = (k) => (ev) => setForm(s=>({...s, [k]: ev.target.value}))

  const submit = (e)=>{
    e.preventDefault()
    if(!validate()) return
    onSave(form)
  }
  // Ensure current country value appears in the dropdown even if it's not present
  const options = (()=>{
    const list = Array.isArray(countries) ? [...countries] : []
    const normalize = (c)=> (c && (c.name || c.country || c.label)) || (typeof c === 'string' ? c : '')
    const labels = list.map(normalize)
    if(form.country && !labels.includes(form.country)){
      list.push({ id: '__current', name: form.country })
    }
    return list
  })()

  return (
    <Box component="form" onSubmit={submit} sx={{mt:2}}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Name" value={form.name} onChange={handleChange('name')} error={!!errors.name} helperText={errors.name} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Email" value={form.email} onChange={handleChange('email')} error={!!errors.email} helperText={errors.email} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Mobile" value={form.mobile} onChange={handleChange('mobile')} error={!!errors.mobile} helperText={errors.mobile} /></Grid>
        <Grid item xs={12} sm={6}>
          <TextField select fullWidth label="Country" value={form.country} onChange={handleChange('country')} error={!!errors.country} helperText={errors.country}>
            {options.map((c, idx)=>{
              const label = (c && (c.name || c.country || c.label)) || (typeof c === 'string' ? c : '')
              const key = c && (c.id || c.code || label) ? (c.id || c.code || label) : idx
              const value = label
              return <MenuItem key={key} value={value}>{label}</MenuItem>
            })}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="State" value={form.state} onChange={handleChange('state')} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="District" value={form.district} onChange={handleChange('district')} /></Grid>
      </Grid>
      <Box sx={{mt:2, display:'flex', gap:1}}>
        <Button type="submit" variant="contained">Save</Button>
        <Button variant="outlined" onClick={onCancel}>Cancel</Button>
      </Box>
    </Box>
  )
}
