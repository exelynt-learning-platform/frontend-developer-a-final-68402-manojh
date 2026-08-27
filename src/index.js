import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { CssBaseline, Container } from '@mui/material'
import App from './App'
import store from './store'

const root = createRoot(document.getElementById('root'))
root.render(
  <Provider store={store}>
    <CssBaseline />
    <Container maxWidth="lg">
      <App />
    </Container>
  </Provider>
)
