import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Slide } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import useContract from "../../../../hooks/contract";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & { children: React.ReactElement<any, any> },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const DeleteModal = ({ isOpen, onClose }: DeleteModalProps) => {
    const { deleteContract } = useContract();

    return (
        <Dialog
            open={isOpen}
            TransitionComponent={Transition}
            keepMounted
            onClose={onClose}
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            sx={{
                '& .MuiDialog-paper': {
                    width: '400px',
                    maxWidth: '90%',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                },
            }}
        >
            <DialogTitle id="delete-dialog-title" sx={{ textAlign: 'center', fontWeight: '500', color: '#333' }}>
                Delete Contract
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="delete-dialog-description" sx={{ textAlign: 'center', mb: 2, color: '#555' }}>
                    Are you sure you want to delete this contract? This action cannot be undone.
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button
                    onClick={() => {
                        deleteContract();
                        onClose();
                    }}
                    color="primary"
                    variant="contained"
                    sx={{
                        mx: 1,
                        backgroundColor: '#e3342f',
                        '&:hover': { backgroundColor: '#cc1f1a' },
                        boxShadow: 'none',
                        textTransform: 'none',
                    }}
                >
                    Delete
                </Button>
                <Button
                    onClick={onClose}
                    color="secondary"
                    variant="outlined"
                    sx={{
                        mx: 1,
                        borderColor: '#e2e8f0',
                        color: '#4a5568',
                        '&:hover': { borderColor: '#cbd5e0', backgroundColor: '#f7fafc' },
                        textTransform: 'none',
                    }}
                >
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteModal;
