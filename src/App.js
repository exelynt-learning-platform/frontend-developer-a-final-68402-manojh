import React from 'react'
import { Box, Typography, Paper } from '@mui/material'
import EmployeeList from './components/EmployeeList'

export default function App(){
  return (
    <Box sx={{my:4}}>
      <Paper sx={{p:3}}>
        <Typography variant="h5" gutterBottom>Employee Management</Typography>
        <EmployeeList />
      </Paper>
    </Box>
  )
}
