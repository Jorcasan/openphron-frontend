export function formatText(text: string): string {
    return text
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/__(.+?)__/g, '<i>$1</i>');
}
export const parseMessage = (message: string) => {
    if (!message) return []
    const regex = /```(?:\w+)?\n([\s\S]*?)```/g;
    const parts: any = [];
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(message)) !== null) {
        if (match.index > lastIndex) {
            parts.push({ type: "text", content: message.slice(lastIndex, match.index) });
        }
        parts.push({ type: "code", content: match[1].trim() });
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < message.length) {
        parts.push({ type: "text", content: message.slice(lastIndex) });
    }

    return parts;
};

export const generateChartCode = (chartData: string) => {
    const codeString = `${chartData}`;
    return codeString;
};

export const validateParameters = (parameters) => {
    let flag = true;
    parameters.forEach(element => {
        if (!element) {
            flag = false;
            return;
        };
    });
    return flag;
}

export const displayData = (data) => {
    if (typeof data === 'undefined') {
        return 'undefined';
    }
    if (data === null) {
        return 'null';
    }
    if (typeof data === 'boolean') {
        return data ? 'true' : 'false';
    }
    if (typeof data === 'number') {
        return data.toFixed(2);
    }
    if (typeof data === 'symbol') {
        return data.toString();
    }
    if (typeof data === 'function') {
        return data.toString();
    }
    if (data instanceof Date) {
        return data.toISOString();
    }
    if (typeof data === 'object') {
        if (Array.isArray(data)) {
            return data.map(displayData).join(', ');
        }
        if (typeof data.toString === 'function') {
            return data.toString();
        }
        return JSON.stringify(data);
    }
    if (typeof data === 'string') {
        if (data.includes('\n')) {
            return data.split('\n').map(line => line.trim()).join(', ');
        }
        return `${data}`;
    }
    return String(data);
};

export const tokenize = (message:string) => {
    const averageTokenLength = 4;
    return Math.ceil(message.length/averageTokenLength);
  }

export const IsTokenError = (error: any) => {
    if(typeof error !== 'string') return false;
    if (error === "You must subscribe tokens!" || error === "Not enough tokens!" || error === "Subscribe already finished!") return true;
    return false;
}

export const priceValue = (id) => {
    if(id==1){
        return 9.99;
    }
    if(id==2){
        return 24.99;
    }
    return 99.99
}



