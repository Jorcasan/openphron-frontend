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