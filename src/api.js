const BASE = 'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1'

async function request(path, options){
  const res = await fetch(`${BASE}${path}`, options)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}

export const api = {
  getCountries: () => request('/country'),
  getEmployees: () => request('/employee'),
  getEmployee: (id) => request(`/employee/${id}`),
  createEmployee: (data) => request('/employee', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}),
  updateEmployee: (id, data) => request(`/employee/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)}),
  deleteEmployee: (id) => request(`/employee/${id}`, {method:'DELETE'})
}
