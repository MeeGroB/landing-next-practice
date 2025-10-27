import { cn } from "@/lib/utils";
import Link from "next/link";


export default function ImageCredit({ className, linkClass }: { className?: string; linkClass?: string }) {
    return (
        <p className={cn("mt-8 font-open-sans",className)}>
            Image from{" "}
            <Link className={cn("border-b", linkClass)} href="">
                Freepik
            </Link>
        </p>
    )
}
