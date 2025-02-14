import { useContext, useEffect, useState } from 'react';
import './index.scss';
import ApiCreationModal from './components/createModal';
import { KeyOutlined, DeleteOutline } from '@mui/icons-material';
import useAPIkey from './hooks/apikey';
import { ApikeyContext } from './context';

const quickstart_guide = `curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=PHRON_API_KEY" \n
-H 'Content-Type: application/json' \n
-X POST \n
-d '{ \n
  "contents": [{ \n
    "parts":[{"text": "Explain how AI works"}] \n
    }] \n
   }'`

const ApiKey = () => {
    const { state } = useContext(ApikeyContext) as any;
    const { apiKeys, getAPIkeys, deleteAPIkey } = useAPIkey();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCopied, setIsCopied] = useState<boolean>(false);

    useEffect(() => {
        getAPIkeys();
    }, [])

    const copyAPIkey = (apiKey: string) => {
        try {
            setIsCopied(true);
            navigator.clipboard.writeText(apiKey);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (error: any) {
            console.log("Error copying API key:", error.message);
        }
    }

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
                            {state.apiKeys?.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className='no-apikeys'>No API keys generated yet.</td>
                                </tr>
                            ) : (
                                state.apiKeys?.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.name}</td>
                                        <td
                                            className='api-key-text'
                                            onClick={() => copyAPIkey(item.apiKey)}
                                        >{item.apiKey}</td>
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