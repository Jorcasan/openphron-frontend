import { useContext, useEffect, useState } from 'react';
import './index.scss';
import { KeyOutlined, DeleteOutline } from '@mui/icons-material';
import ApiCreationModal from './components/createModal';
import useAPIkey from './hooks/apikey';
import { ApikeyContext } from './context';

const quickstart_guide = `curl "http://localhost:9001/v1/models/mistral/updateData/?apiKey=yRAuH0Vb3PLrKk2l58AsdstNLZ58YD"
-H 'Content-Type: application/json'        
-H 'Authentication: YOUR_ADDRESS'
-X POST 
-d '{ 
  "contents": [{
    "updateType": "question" // In addition this to, user can update data of other type,
    "description": // Question Update Case,
        "id": "1",
        "oracleId": "1",
        "question": "What is the capital of France?",
        "answer": "Paris"
        }] 
   }'`

const ApiKey = () => {
    const { apiKeys, getAPIkeys, deleteAPIkey } = useAPIkey();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [createdApiKey, setCreatedApiKey] = useState('');

    useEffect(() => {
        getAPIkeys();
    }, [])

    return (
        <div className="api-key-container">
            <h1 className='api-key-title'>API Keys</h1>
            <div className='quickstart-guide'>
                {quickstart_guide}
            </div>
            <button className='api-creation-modal-btn' onClick={() => setIsModalOpen(true)}>
                <KeyOutlined fontSize='small' />
                Create API key
            </button>
            <ApiCreationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} createdApiKey={createdApiKey} setCreatedApiKey={setCreatedApiKey} />
            <div className="api-keys-list">
                <h2>Your API keys are listed below. You can also view and manage your API keys here.</h2>
                <div className="api-keys-table">
                    <table>
                        <thead>
                            <tr>
                                <th>API key name</th>
                                <th>API key</th>
                                <th>created</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {apiKeys?.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className='no-apikeys'>No API keys generated yet.</td>
                                </tr>
                            ) : (
                                apiKeys?.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.name}</td>
                                        <td
                                            className='api-key-text'
                                            onClick={() => { setIsModalOpen(true); setCreatedApiKey(item.apiKey); }}
                                        >{item.apiKey.substring(0, 5)}...
                                            {item.apiKey.substring(item.apiKey.length - 5)}
                                        </td>
                                        <td>{item.createdAt}</td>
                                        <td>
                                            <button onClick={() => deleteAPIkey(item.apiKey)}>
                                                <DeleteOutline fontSize='small' />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>

                </div>
            </div>
        </div >
    );
};

export default ApiKey;