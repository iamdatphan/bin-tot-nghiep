import { motion } from "motion/react";
import { getVariants, IconWrapper, useAnimateIconContext } from "@animate-ui/react/icons";

const animations = {
    default: {
        box: {},
        arrow: {
            initial: { x: 0, y: 0 },
            animate: {
                x: [0, 2.5, 0],
                y: [0, -2.5, 0],
                transition: { duration: 0.75, ease: "easeInOut" },
            },
        },
    },
    "default-loop": {
        box: {},
        arrow: {
            initial: { x: 0, y: 0 },
            animate: {
                x: [0, 2.5, 0],
                y: [0, -2.5, 0],
                transition: { duration: 0.75, ease: "easeInOut" },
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
            <motion.path
                d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
                variants={variants.box}
                initial="initial"
                animate={controls}
            />
            <motion.g variants={variants.arrow} initial="initial" animate={controls}>
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
            </motion.g>
        </motion.svg>
    );
}

export function ExternalLink(props) {
    return <IconWrapper icon={IconComponent} {...props} />;
}

export { animations, ExternalLink as ExternalLinkIcon };
