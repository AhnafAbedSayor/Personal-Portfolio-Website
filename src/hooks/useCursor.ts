// src/hooks/useCursor.ts
import { useState, useEffect } from 'react';

type CursorState = {
    x: number;
    y: number;
    variant: 'default' | 'text' | 'link';
};

export default function useCursor() {
    const [cursor, setCursor] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [cursorVariant, setCursorVariant] = useState<'default' | 'text' | 'link'>('default');

    useEffect(() => {
        const mouseMove = (e: MouseEvent) => {
            setCursor({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', mouseMove);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
        };
    }, []);

    return { cursor, cursorVariant };
}