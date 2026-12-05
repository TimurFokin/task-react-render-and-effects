import React, { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    // Храним последнее сообщение. null означает, что сообщений еще не было.
    const [lastMessage, setLastMessage] = useState<string | null>(null);

    useEffect(() => {
        // При смене источника сбрасываем сообщение на null (будет отображено как -1)
        setLastMessage(null);

        // Обработчик новых сообщений
        const handleMessage = (message: string) => {
            setLastMessage(message);
        };

        // Подписываемся на события источника
        subscribe(sourceId, handleMessage);

        // Функция очистки: отписываемся при размонтировании или смене sourceId
        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]); // Эффект перезапускается при смене sourceId

    // В задании формат: <Название>: <последнее_сообщение>
    // Название источника — это просто sourceId.
    // Если сообщения нет (null), выводим -1.
    return (
        <div>
            {sourceId}: {lastMessage !== null ? lastMessage : -1}
        </div>
    );
}
