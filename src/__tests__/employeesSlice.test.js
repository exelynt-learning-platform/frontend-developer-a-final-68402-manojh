import reducer, { fetchEmployees } from '../features/employeesSlice'

describe('employees slice', ()=>{
  it('should return initial state', ()=>{
    const state = reducer(undefined, {type:'unknown'})
    expect(state.items).toBeDefined()
  })
})
