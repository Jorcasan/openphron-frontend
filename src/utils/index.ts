import { toast } from 'react-toastify';

export const checkError = (error: any) => {

    if (error.verifyError) {
        createNotification("error", "Signature Error!, please try to sign again!");
        throw new Error(error.verifyError);
    }
    if (typeof error !== 'string') return false;
    if (error.startsWith("Request") || error.startsWith("Network")) {
        createNotification("error", "Server error, please try again later!");
        throw new Error(error);
    }
    if (error === "You must subscribe tokens!" || error === "Not enough tokens!" || error === "Subscribe already finished!") {
        createNotification("warning", error);
        throw new Error(error);
    }
    return false;
}


export const requestNotificationPermission = async () => {
    if (Notification.permission !== "granted") {
        await Notification.requestPermission();
    }
};

export const showNotification = (title: string, message?: string) => {
    if (Notification.permission === "granted") {
        let notification = new Notification(title, {
            body: message,
            icon: "/images/notification-icon.png",
        });

        notification.onclick = () => {
            window.focus();
        }
    }
};

export const createNotification = (type: string, message: string) => {
    switch (type) {
        case 'info':
            toast.info(message);
            break;
        case 'success':
            toast.success(message);
            break;
        case 'warning':
            toast.warn(message);
            break;
        case 'error':
            toast.error(message);
            break;
        default:
            toast.info(message);
            break;
    }
};

