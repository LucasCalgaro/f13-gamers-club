import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const GameCard = ({
  game,
  index,
}: {
  game: {
    name: string;
    image: string;
    className?: string;
    color: string;
  };
  index: number;
}) => {
  return (
    <motion.div
      key={game.name}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex items-center justify-center group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
    >
      <img
        src={game.image}
        alt={game.name}
        className={cn(
          "w-full transition-transform duration-500 group-hover:scale-110 scale-100",
          game?.className
        )}
      />
      <div className={cn(`absolute inset-0 bg-gradient-to-t`, game.color)} />
    </motion.div>
  );
};

export default GameCard;
