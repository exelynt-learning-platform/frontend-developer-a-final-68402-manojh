import React from 'react'
import { Dialog, DialogTitle, DialogActions, Button } from '@mui/material'

export default function ConfirmDialog({open, title='Confirm', onClose, onConfirm}){
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{sx:{zIndex: 3000}}}
      BackdropProps={{sx:{zIndex: 2999}}}
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" onClick={onConfirm}>Delete</Button>
      </DialogActions>
    </Dialog>
  )
}
