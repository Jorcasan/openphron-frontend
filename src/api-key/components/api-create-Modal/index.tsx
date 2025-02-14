import React, { useEffect, useRef, useState } from 'react';
import { TransitionProps } from "@mui/material/transitions";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Slide } from '@mui/material';

import './index.scss';
import { useApiKey } from '../../hooks';
import { KeyOutlined } from '@mui/icons-material';

const ApiCreationModal = ({ isOpen, onClose }) => {
  // const { createAPIkey } = useApiKey()
  const [apiName, setApiName] = useState('');
  const apiModalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (apiModalRef.current && !apiModalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    setApiName('')
    // return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleCreateAPIkey = async () => {
    if (apiName.length === 0) return;
    // await createAPIkey(apiName)
    onClose();
  }

  return (
    <Dialog
      open={isOpen}
      TransitionComponent={Transition}
      keepMounted
      onClose={onClose}
      aria-labelledby="use-dialog-title"
      aria-describedby="use-dialog-description"
      className="use-modal-dialog"
    >
      <DialogTitle id="use-dialog-title" className="use-modal-title">
        Create API key
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="use-dialog-description" className="use-modal-description">
          <label htmlFor="">API Name:</label>
          <input
            className='api-name-input'
            type="text"
            value={apiName}
            onChange={(e) => setApiName(e.target.value)}
            placeholder='Enter API name'
          />
        </DialogContentText>
      </DialogContent>
      <DialogActions className="use-modal-actions">
        <button onClick={onClose} className='cancel-btn'>
          Cancel
        </button>
        <button onClick={handleCreateAPIkey}
          className={apiName ? 'api-create-btn' : 'none'}
        >
          <KeyOutlined />
          Create API key
        </button>
      </DialogActions>
    </Dialog >
  );
};

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement<any, any> },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});


export default ApiCreationModal;