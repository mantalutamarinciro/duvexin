import LandingLayout from "@/app/landing/layout";
import type { PropsWithChildren } from "react";


export default function IrelandPageLayout({ children }: PropsWithChildren) {
    return (
        <LandingLayout>
            {children}
        </LandingLayout>
    )
}
