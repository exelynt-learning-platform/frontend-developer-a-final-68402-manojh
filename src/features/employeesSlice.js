import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../api'

export const fetchEmployees = createAsyncThunk('employees/fetchAll', async ()=>{
  return api.getEmployees()
})

export const fetchEmployeeById = createAsyncThunk('employees/fetchById', async (id, {rejectWithValue})=>{
  try{
    return await api.getEmployee(id)
  }catch(e){
    return rejectWithValue(e.message)
  }
})

export const createEmployee = createAsyncThunk('employees/create', async (data)=>{
  return api.createEmployee(data)
})

export const updateEmployee = createAsyncThunk('employees/update', async ({id,data})=>{
  return api.updateEmployee(id,data)
})

export const deleteEmployee = createAsyncThunk('employees/delete', async (id)=>{
  await api.deleteEmployee(id)
  return id
})

const employeesSlice = createSlice({
  name: 'employees',
  initialState: {items:[], loading:false, error:null, selected:null},
  reducers: {
    clearSelected(state){ state.selected = null }
  },
  extraReducers: (builder)=>{
    builder
      .addCase(fetchEmployees.pending, (s)=>{s.loading=true; s.error=null})
      .addCase(fetchEmployees.fulfilled, (s, a)=>{s.loading=false; s.items=a.payload})
      .addCase(fetchEmployees.rejected, (s, a)=>{s.loading=false; s.error=a.error.message})

      .addCase(fetchEmployeeById.pending, (s)=>{s.loading=true; s.error=null; s.selected=null})
      .addCase(fetchEmployeeById.fulfilled, (s,a)=>{s.loading=false; s.selected=a.payload})
      .addCase(fetchEmployeeById.rejected, (s,a)=>{s.loading=false; s.error=a.payload || a.error.message})

      .addCase(createEmployee.fulfilled, (s,a)=>{s.items.push(a.payload)})
      .addCase(updateEmployee.fulfilled, (s,a)=>{s.items = s.items.map(it=> it.id===a.payload.id? a.payload:it)})
      .addCase(deleteEmployee.fulfilled, (s,a)=>{s.items = s.items.filter(it=> it.id!==a.payload)})
  }
})

export const { clearSelected } = employeesSlice.actions

export default employeesSlice.reducer
