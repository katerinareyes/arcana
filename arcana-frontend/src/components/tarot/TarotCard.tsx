import type { ReadingCardData } from "../../types/tarot";
import CardBack from "./CardBack";

import { motion } from 'motion/react';

interface TarotCardProps {
    readingCard: ReadingCardData;
    isRevealed?: boolean;
    delay?: number;
}

function TarotCard({
    readingCard,
    isRevealed = true,
    delay = 0,
}: TarotCardProps) {

    const { card, orientation } = readingCard;

    if (!isRevealed) {
        return <CardBack />
    }

    return (
        <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.8,
                delay,
            }}
        >
            <div className="relative aspect-[3/5] w-full">

                {/* Reverso de la carta */}
                <motion.div
                    className="absolute inset-0"
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: isRevealed ? 180 : 0 }}
                    transition={{
                        duration: 0.8,
                        delay: isRevealed ? delay + 0.4 : 0,
                    }}
                    style={{
                        backfaceVisibility: 'hidden',
                    }}
                >
                    <CardBack />
                </motion.div>

                {/* Cara de la carta */}
                <motion.div
                    className="absolute inset-0"
                    initial={{ rotateY: -180 }}
                    animate={{ rotateY: isRevealed ? 0 : -180 }}
                    transition={{
                        duration: 0.8,
                        delay: isRevealed ? delay + 0.5 : 0,
                    }}
                    style={{
                        backfaceVisibility: 'hidden',
                    }}
                >
                    <div className="h-full w-full overflow-hidden rounded-lg border-2 border-[#b99a65] bg-[#b99a65] shadow-lg">
                        <img
                            src={`/public/tarot_images/${card.id}.svg`}
                            alt={card.name}
                            className={`block h-full w-full object-contain ${orientation === 'reversed' ? 'rotate-180' : ''
                                }`}
                        />
                    </div>
                </motion.div>

            </div>

            <h3 className="mt-3 text-center font-serif text-[#d5b77e]">
                {card.name}
            </h3>

            <p className="mt-1 text-center text-xs text-[#bba987]">
                {orientation === 'upright' ? 'Derecha' : 'Invertida'}
            </p>
        </motion.div>
    );
}

export default TarotCard;

