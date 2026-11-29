import {motion} from 'motion/react';

export function SahalaTeamBadge() {
  return (
    <motion.div
      initial={{opacity: 0, y: 12, scale: 0.94}}
      animate={{opacity: 1, y: 0, scale: 1}}
      transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.4}}
      aria-hidden="true"
      className="pointer-events-none fixed right-4 bottom-20 z-30 flex select-none items-center gap-2 rounded-full bg-white/85 py-1.5 pr-3.5 pl-1.5 shadow-[0_12px_30px_-12px_rgba(23,50,77,0.28)] ring-1 ring-[#17324D]/10 backdrop-blur-md lg:bottom-4"
    >
      <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#168C8C] to-[#2563A6]">
        <motion.span
          animate={{scale: [1, 1.7], opacity: [0.55, 0]}}
          transition={{duration: 2.2, repeat: Infinity, ease: 'easeOut'}}
          className="absolute inset-0 rounded-full bg-[#168C8C]/55"
        />
        <span className="relative h-1.5 w-1.5 rounded-full bg-white/95" />
      </span>
      <span className="text-[11px] font-medium leading-none tracking-tight text-[#667085]">
        by <span className="font-display font-bold text-[#17324D]">Sahala Team</span>
      </span>
    </motion.div>
  );
}