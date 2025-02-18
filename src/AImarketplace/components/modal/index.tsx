import { useEffect, useState } from 'react';
import './index.scss';
import { Dialog } from '@radix-ui/react-dialog';
import { DialogContent, DialogHeader, DialogTitle } from 'components/ui/dialog';

const Modal = ({ isOpen, onClose, title, children }) => {
    const [modalstyle, setModalStyle] = useState(true);

    useEffect(() => {
        if (!title) return;
        title == "Subscribe this Oracle" ? setModalStyle(true) : setModalStyle(false);
    }, [title])

    if (!isOpen) return null;
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            {/* <DialogTrigger>Open</DialogTrigger> */}
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Subscribe this Oracle</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                    {children}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default Modal;