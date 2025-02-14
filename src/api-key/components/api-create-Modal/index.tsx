import { useState } from 'react';
import './index.scss';
import useAPIkey from '@/api-key/hooks/apikey';

const ApiCreationModal = ({ isOpen, onClose }) => {
  const { createAPIkey } = useAPIkey()
  const [apiName, setApiName] = useState('');

  if (!isOpen) return null;

  const handleCreateAPIkey = async () => {
    await createAPIkey(apiName)
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Create API</h2>
        <div className="form-group">
          <label htmlFor="apiName">API Name:</label>
          <input
            type="text"
            value={apiName}
            onChange={(e) => setApiName(e.target.value)}
            placeholder='Enter API name'
          />
        </div>
        <div className="modal-actions">
          <button onClick={onClose}>
            Cancel
          </button>
          <button onClick={handleCreateAPIkey}
            className='create-api-btn'
          >
            Create API
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiCreationModal;