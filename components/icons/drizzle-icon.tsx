import * as React from "react";
import {IconProps} from "@/types";

const DrizzleIcon = ({size = 20, ...props}: IconProps) => (
    <svg
        height={size}
        viewBox="0 0 160 160"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect x="55" y="6" width="24" height="68" rx="12" transform="rotate(15 55 6)"/>
        <rect x="87" y="86" width="24" height="68" rx="12" transform="rotate(15 87 86)"/>
        <rect x="15" y="86" width="24" height="68" rx="12" transform="rotate(15 15 86)"/>
    </svg>
);
export default DrizzleIcon;
