import { motion } from "motion/react";
import { IconWrapper, getVariants, useAnimateIconContext } from "@animate-ui/react/icons";

const animations = {
    default: {
        group: {
            initial: { y: 0 },
            animate: {
                y: [0, 3.5, 0],
                transition: { duration: 0.75, ease: "easeInOut" },
            },
        },
        path1: {},
        path2: {},
    },
    "default-loop": {
        group: {
            initial: { y: 0 },
            animate: {
                y: [0, 3.5, 0],
                transition: { duration: 0.85, ease: "easeInOut" },
            },
        },
        path1: {
            initial: { scaleY: 1, originY: 0 },
            animate: {
                scaleY: [1, 1.12, 1],
                transition: { duration: 0.85, ease: "easeInOut" },
            },
        },
        path2: {},
    },
    pointing: {
        group: {},
        path1: {
            initial: { d: "M12 5v14" },
            animate: {
                d: ["M12 5v14", "M12 5v10", "M12 5v14"],
                transition: { duration: 0.5, ease: "easeInOut" },
            },
        },
        path2: {
            initial: { y: 0 },
            animate: {
                y: [0, -4, 0],
                transition: { duration: 0.5, ease: "easeInOut" },
            },
        },
    },
    "pointing-loop": {
        group: {},
        path1: {
            initial: { d: "M12 5v14" },
            animate: {
                d: ["M12 5v14", "M12 5v10", "M12 5v14"],
                transition: { duration: 0.8, ease: "easeInOut" },
            },
        },
        path2: {
            initial: { y: 0 },
            animate: {
                y: [0, -4, 0],
                transition: { duration: 0.8, ease: "easeInOut" },
            },
        },
    },
    out: {
        group: {
            initial: { y: 0, opacity: 1 },
            animate: {
                y: [0, 12, -12, 0],
                opacity: [1, 0, 0, 1],
                transition: { duration: 0.7, ease: "easeInOut" },
            },
        },
        path1: {},
        path2: {},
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
            <motion.g variants={variants.group} initial="initial" animate={controls}>
                <motion.path d="M12 5v14" variants={variants.path1} initial="initial" animate={controls} />
                <motion.path
                    d="m19 12-7 7-7-7"
                    variants={variants.path2}
                    initial="initial"
                    animate={controls}
                />
            </motion.g>
        </motion.svg>
    );
}

export function ArrowDown(props) {
    return <IconWrapper icon={IconComponent} {...props} />;
}
