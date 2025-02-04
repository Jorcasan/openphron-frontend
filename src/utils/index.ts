export const checkError = (error: any) => {

    if (error.verifyError) {
        showNotification("Signature Error!", `${error.verifyError}\n please try to sign again!`);
        throw new Error(error.verifyError);
    }
    if (typeof error !== 'string') return false;
    if (error.startsWith("Request")) {
        showNotification("Request failed!", "Server error, please try again later!");
        throw new Error(error);
    }
    if (error === "You must subscribe tokens!" || error === "Not enough tokens!" || error === "Subscribe already finished!") {
        showNotification("Token Error!", error);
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
        };
    }
};

requestNotificationPermission();
