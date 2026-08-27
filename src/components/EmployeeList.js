import React, {useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchEmployees, fetchEmployeeById, createEmployee, updateEmployee, deleteEmployee } from '../features/employeesSlice'
import { fetchCountries } from '../features/countriesSlice'
import { Table, TableHead, TableRow, TableCell, TableBody, IconButton, Box, TextField, Button, Typography, Dialog, DialogTitle, DialogContent } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import Loading from './Loading'
import ConfirmDialog from './ConfirmDialog'
import EmployeeForm from './EmployeeForm'
import { clearSelected } from '../features/employeesSlice'

export default function EmployeeList(){
  const dispatch = useDispatch()
  const {items, loading, error, selected} = useSelector(s=>s.employees)
  const countriesState = useSelector(s=>s.countries)
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [searchId, setSearchId] = useState('')
  const [searchPerformed, setSearchPerformed] = useState(false)

  useEffect(()=>{ dispatch(fetchEmployees()); dispatch(fetchCountries()) }, [dispatch])

  const onSearch = ()=>{
    if(!searchId) { dispatch(fetchEmployees()); return }
    setSearchPerformed(true)
    dispatch(fetchEmployeeById(searchId))
  }

  const onStartEdit = (emp)=>{ setEditing(emp); setCreating(false) }
  const onStartCreate = ()=>{ setCreating(true); setEditing(null) }
  const onSave = async (data)=>{
    if(editing) await dispatch(updateEmployee({id:editing.id, data})).unwrap()
    else await dispatch(createEmployee(data)).unwrap()
    setEditing(null); setCreating(false)
  }

  const onDelete = async ()=>{
    await dispatch(deleteEmployee(toDelete.id)).unwrap()
    setConfirmOpen(false); setToDelete(null)
  }

  const onBack = ()=>{
    dispatch(clearSelected())
    dispatch(fetchEmployees())
    setSearchPerformed(false)
    setSearchId('')
  }

  if(loading) return <Loading />

  return (
    <Box>
      <Box sx={{display:'flex', gap:1, mb:2}}>
        <TextField placeholder="Search by ID" value={searchId} onChange={e=>setSearchId(e.target.value)} />
        <Button onClick={onSearch} variant="outlined">Search</Button>
        <Button startIcon={<AddIcon />} onClick={onStartCreate} variant="contained">Add Employee</Button>
        {(selected || searchPerformed) && <Button onClick={onBack} variant="text">Back</Button>}
      </Box>

      {error && <Typography color="error">{error}</Typography>}

      {selected ? (
        <Box>
          <Typography variant="h6">Search Result</Typography>
          <Table>
            <TableHead>
              <TableRow><TableCell>ID</TableCell><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Mobile</TableCell><TableCell>Country</TableCell><TableCell>Actions</TableCell></TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>{selected.id}</TableCell>
                <TableCell>{selected.name}</TableCell>
                <TableCell>{selected.email}</TableCell>
                <TableCell>{selected.mobile}</TableCell>
                <TableCell>{selected.country}</TableCell>
                <TableCell>
                  <IconButton onClick={()=>onStartEdit(selected)}><EditIcon /></IconButton>
                  <IconButton onClick={()=>{setToDelete(selected); setConfirmOpen(true)}}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Box>
      ) : (
        <>
          {items.length===0 ? <Typography>No employees yet.</Typography> : (
            <Table>
              <TableHead>
                <TableRow><TableCell>ID</TableCell><TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Mobile</TableCell><TableCell>Country</TableCell><TableCell>Actions</TableCell></TableRow>
              </TableHead>
              <TableBody>
                {items.map(emp=> (
                  <TableRow key={emp.id}>
                    <TableCell>{emp.id}</TableCell>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.email}</TableCell>
                    <TableCell>{emp.mobile}</TableCell>
                    <TableCell>{emp.country}</TableCell>
                    <TableCell>
                      <IconButton onClick={()=>onStartEdit(emp)}><EditIcon /></IconButton>
                      <IconButton onClick={()=>{setToDelete(emp); setConfirmOpen(true)}}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </>
      )}

      <Dialog open={Boolean(editing || creating)} onClose={()=>{setEditing(null); setCreating(false)}} PaperProps={{sx:{zIndex:3000}}} BackdropProps={{sx:{zIndex:2999}}} fullWidth maxWidth="sm">
        <DialogTitle>{editing? 'Edit Employee' : 'Add Employee'}</DialogTitle>
        <DialogContent>
          <EmployeeForm initial={editing||{}} countries={countriesState.items} onCancel={()=>{setEditing(null); setCreating(false)}} onSave={onSave} />
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={confirmOpen} title={`Delete ${toDelete?.name || ''}?`} onClose={()=>setConfirmOpen(false)} onConfirm={onDelete} />
    </Box>
  )
}
