"use client";

import type { HTMLAttributes } from "react";
import { cx } from "@/utils/cx";

export const Divider = (props: HTMLAttributes<HTMLDivElement>) => {
    return (
        <div {...props} className={cx("py-6", props.className)}>
            <hr className="h-px w-full border-none bg-border-secondary" />
        </div>
    );
};
