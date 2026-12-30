import LandingLayout from "@/app/landing/layout";
import type { PropsWithChildren } from "react";


export default function NetherlandsPageLayout({ children }: PropsWithChildren) {
    return (
        <LandingLayout>
            {children}
        </LandingLayout>
    )
}
