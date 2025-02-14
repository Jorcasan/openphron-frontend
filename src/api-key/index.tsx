import { useEffect, useState } from 'react';
import './index.scss';
import ApiCreationModal from './components/api-create-Modal';
import { KeyOutlined, Delete, DeleteOutline } from '@mui/icons-material';
import { Rabbit } from 'lucide-react';

const quickstart_guide = `curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=GEMINI_API_KEY" \n
-H 'Content-Type: application/json' \n
-X POST \n
-d '{ \n
  "contents": [{ \n
    "parts":[{"text": "Explain how AI works"}] \n
    }] \n
   }'`

const ApiKey = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [apiKeys, setApiKeys] = useState<any>([
        { id: '1', name: 'dfdf', api_key: 'sdfsf', created: 'dfef' },
        { id: '2', name: 'dfdf', api_key: 'sdfsf', created: 'dfef' }
    ]);

    const deleteApiKey = (id: string) => {
        setApiKeys(apiKeys.filter((key: any) => key.id !== id));
    };

    useEffect(() => {
        
    },[])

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
            <ApiCreationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <div className="api-keys-list">
                <h2>Your API keys are listed below. You can also view and manage your API keys here.</h2>
                <table className="api-keys-table">
                    <tr>
                        <th>API key name</th>
                        <th>API key</th>
                        <th>created</th>
                    </tr>
                    {apiKeys.length === 0 ? (
                        <tr>
                            <p>No API keys generated yet.</p>
                        </tr>
                    ) : (
                        apiKeys.map(({ id, name, key }) => (
                            <tr key={id}>
                                <span>{name}: {key}</span>
                                <button onClick={() => deleteApiKey(id)}>
                                    <DeleteOutline fontSize='small' />
                                </button>
                            </tr>
                        ))
                    )}
                </table>
            </div>
        </div >
    );
};

export default ApiKey;