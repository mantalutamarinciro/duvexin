
import LandingLayout from "@/app/landing/layout";
import type { PropsWithChildren } from "react";


export default function VersaillesPageLayout({ children }: PropsWithChildren) {
    return (
        <LandingLayout>
            {children}
        </LandingLayout>
    )
}
