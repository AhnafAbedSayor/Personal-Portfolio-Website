// src/components/Cursor.tsx
import { motion } from 'framer-motion';

type CursorProps = {
    cursor: { x: number; y: number };
    cursorVariant: string;
};

const Cursor = ({ cursor, cursorVariant }: CursorProps) => {
    return (
        <>
            <motion.div
                className="fixed w-2 h-2 bg-white rounded-full pointer-events-none z-50"
                animate={{
                    x: cursor.x - 4,
                    y: cursor.y - 4,
                }}
                transition={{ type: 'spring', mass: 0.1 }}
            />
            <motion.div
                className="fixed w-8 h-8 border-2 border-white rounded-full pointer-events-none z-50"
                animate={{
                    x: cursor.x - 16,
                    y: cursor.y - 16,
                }}
                transition={{ type: 'spring', mass: 0.1 }}
            />
        </>
    );
};

export default Cursor;