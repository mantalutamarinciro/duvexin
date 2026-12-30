import LandingLayout from "@/app/landing/layout";
import type { PropsWithChildren } from "react";


export default function SwitzerlandPageLayout({ children }: PropsWithChildren) {
    return (
        <LandingLayout>
            {children}
        </LandingLayout>
    )
}
