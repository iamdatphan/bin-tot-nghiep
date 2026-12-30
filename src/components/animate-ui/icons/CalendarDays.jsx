import { motion } from "motion/react";
import { getVariants, IconWrapper, useAnimateIconContext } from "@animate-ui/react/icons";

const animations = {
    default: {
        dot1: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0, ease: "easeInOut" },
            },
        },
        dot2: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0.1, ease: "easeInOut" },
            },
        },
        dot3: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0.2, ease: "easeInOut" },
            },
        },
        dot4: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0.3, ease: "easeInOut" },
            },
        },
        dot5: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0.4, ease: "easeInOut" },
            },
        },
        dot6: {
            initial: { opacity: 1, scale: 1 },
            animate: {
                opacity: [1, 0.25, 1],
                scale: [1, 0.7, 1],
                transition: { duration: 0.9, delay: 0.5, ease: "easeInOut" },
            },
        },
    },
};

function IconComponent({ size = 16, ...props }) {
    const { controls } = useAnimateIconContext();
    const variants = getVariants(animations);

    return (
        <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width={18} height={18} x={3} y={4} rx={2} />
            <path d="M3 10h18" />
            <motion.path d="M8 14h.01" variants={variants.dot1} initial="initial" animate={controls} />
            <motion.path d="M12 14h.01" variants={variants.dot2} initial="initial" animate={controls} />
            <motion.path d="M16 14h.01" variants={variants.dot3} initial="initial" animate={controls} />
            <motion.path d="M8 18h.01" variants={variants.dot4} initial="initial" animate={controls} />
            <motion.path d="M12 18h.01" variants={variants.dot5} initial="initial" animate={controls} />
            <motion.path d="M16 18h.01" variants={variants.dot6} initial="initial" animate={controls} />
        </motion.svg>
    );
}

export function CalendarDays(props) {
    return <IconWrapper icon={IconComponent} {...props} />;
}

export { animations, CalendarDays as CalendarDaysIcon };
