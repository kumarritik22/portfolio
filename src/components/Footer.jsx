"use client";

import { socials } from "@/data/socials.js";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialIcons from "./SocialIcons.jsx";
import useViewTransition from "@/hooks/useViewTransition.js";
import { useEffect, useState } from "react";
import { RiFileCopyLine, RiCheckLine, RiArrowUpLine } from "@remixicon/react";

const CONTACT_EMAIL = "ritik.kumar22@outlook.com";

const Footer = ({ variant="minimal", meta }) => {

    const pathname = usePathname();
    const { navigateTo } = useViewTransition();

    const handleLinkClick = (e, href) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigateTo(href);
    };

    const leftLabel = meta ?? `© ${new Date().getFullYear()} Ritik Kumar`;

    const showContactCta = pathname !== "/contact";

    const [time, setTime] = useState("");

    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (variant !== "full") return;

        const updateTime = () => {
            setTime(
            new Date().toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            })
            );
        };

        updateTime();
        const intervalId = setInterval(updateTime, 30000);
        return () => clearInterval(intervalId);
    }, [variant]);
    
    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => {
            setCopied(false);
            }, 2000);
        } catch (error) {
            console.error("Error occurred while copying email:", error);
        }
    };

    const handleScrollTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    };

    const bottomBar = (
        <div className="px-7 py-3 border-t border-border flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted">
            <div className="left-side flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>{leftLabel}</span>
                <span className="h-3 w-px bg-border" aria-hidden="true"></span>
                <div className="flex items-center gap-4">
                    {socials.map((social) => (
                        <a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            title={social.label}
                            className="text-foreground opacity-45 hover:opacity-100 transition-opacity duration-300"
                        >
                            <SocialIcons name={social.icon} className="w-4 h-4" />
                        </a>
                    ))}
                </div>
            </div>
            {showContactCta && (
                <Link 
                    href="/contact" 
                    className="text-foreground hover:text-accent transition-colors"
                    onClick={(e) => handleLinkClick(e, "/contact")}
                >
                    Get in Touch →
                </Link>
            )}
        </div>
    )
    if (variant === "minimal") return <footer>{bottomBar}</footer>;

    return (
        <footer className="border-t border-border bg-background w-full">
            <div className="px-7 pt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"        aria-hidden="true"></span>
                    <div>AVAILABLE FOR ROLES · OPEN TO WORK</div>
                </div>
                <div>Noida, IN {time && `· ${time} IST`}</div>
            </div>

            <div className="left px-7 py-14 md:py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
                    Let&apos;s build something 
                    <br /> 
                    worth <em className="italic">remembering</em>. 
                </h2>
                <div className="flex flex-col items-start md:items-end gap-4">
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="cursor-pointer border border-border px-4 py-2 font-mono text-[0.72rem] tracking-[0.06em] text-foreground hover:border-foreground transition-colors flex items-center gap-2 min-w-[250px] justify-center"
                    >
                        {copied ? (
                            <>
                                <RiCheckLine className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                                <span className="text-accent">Copied</span>
                            </>
                        ) : (
                            <>
                                <RiFileCopyLine className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{CONTACT_EMAIL}</span>
                            </>
                        )}
                    </button>
                    <button 
                        type="button" 
                        onClick={handleScrollTop} 
                        className="flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted hover:text-foreground transition-colors cursor-pointer"
                    >
                        Back to Top <RiArrowUpLine className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
            {bottomBar}
        </footer>
    );
}

export default Footer
