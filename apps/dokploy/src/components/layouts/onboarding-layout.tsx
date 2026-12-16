import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, ShieldCheck, Terminal, Zap } from "lucide-react";
import type React from "react";
import { useWhitelabelingPublic } from "~/utils/hooks/use-whitelabeling";
import { Logo } from "../shared/logo";

interface Props {
	children: React.ReactNode;
	/** Overrides the default quote in the left panel (desktop only). */
	leftPanel?: React.ReactNode;
}
export const OnboardingLayout = ({ children, leftPanel }: Props) => {
	const { config: whitelabeling } = useWhitelabelingPublic();
	const appName = whitelabeling?.appName || "Servrix";
	const appDescription =
		whitelabeling?.appDescription ||
		"Automated cloud deployment & workspace orchestration — push code and go live in minutes.";
	const logoUrl =
		whitelabeling?.loginLogoUrl || whitelabeling?.logoUrl || undefined;
	const logoLightUrl =
		whitelabeling?.loginLogoLightUrl ||
		whitelabeling?.logoLightUrl ||
		undefined;

	return (
		<div className="container relative min-h-svh flex-col items-center justify-center flex lg:max-w-none lg:grid lg:grid-cols-2 lg:px-0 w-full bg-background">
			<div className="relative hidden h-full flex-col overflow-hidden border-r border-white/[0.08] bg-black p-10 text-white lg:flex">
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						backgroundImage:
							"radial-gradient(60% 50% at 30% 15%, rgba(59, 130, 246, 0.12), transparent 60%)",
					}}
				/>
				<div
					className="pointer-events-none absolute inset-0 opacity-20"
					style={{
						backgroundImage:
							"linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
						backgroundSize: "48px 48px",
					}}
				/>
				<div className="relative z-20 flex items-center justify-between">
					<Link
						to="/"
						className="flex items-center text-base font-semibold tracking-tight gap-2.5 text-white"
					>
						<Logo
							className="size-8"
							logoUrl={logoUrl}
							logoLightUrl={logoLightUrl}
						/>
						<span>{appName}</span>
					</Link>
					<Link
						to="/"
						className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
					>
						<ArrowLeft className="size-3.5" />
						Home
					</Link>
				</div>

				<div className="relative z-20 my-auto max-w-md space-y-6">
					{leftPanel ?? (
						<>
							<div className="font-mono text-xs uppercase tracking-widest text-zinc-500">
								Cloud Control Plane
							</div>
							<h2 className="text-3xl font-bold tracking-tight text-white leading-tight">
								Deploy your project in minutes.
							</h2>
							<p className="text-sm leading-relaxed text-zinc-400">
								{appDescription}
							</p>
							<div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#070709]">
								<div className="flex items-center gap-3 px-4 py-3.5 text-sm text-zinc-200">
									<Zap className="size-4 text-emerald-400 shrink-0" />
									<span>Auto-builds React, Vue, Angular, Python &amp; PHP</span>
								</div>
								<div className="flex items-center gap-3 px-4 py-3.5 text-sm text-zinc-200">
									<ShieldCheck className="size-4 text-emerald-400 shrink-0" />
									<span>Traefik reverse proxy &amp; Let&apos;s Encrypt SSL</span>
								</div>
								<div className="flex items-center gap-3 px-4 py-3.5 text-sm text-zinc-200">
									<Terminal className="size-4 text-emerald-400 shrink-0" />
									<span>Live container logs, shell &amp; 1-click databases</span>
								</div>
								<div className="flex items-center gap-3 px-4 py-3.5 text-sm text-zinc-200">
									<Check className="size-4 text-emerald-400 shrink-0" />
									<span>Multi-server clusters on your own infrastructure</span>
								</div>
							</div>
						</>
					)}
				</div>

				<div className="relative z-20 flex items-center justify-between text-xs text-zinc-500">
					<span>{whitelabeling?.footerText || "Servrix Cloud Platform"}</span>
					<span>v0.31</span>
				</div>
			</div>
			<div className="flex min-h-svh w-full flex-col px-6">
				<div className="flex items-center justify-between pt-6 lg:hidden">
					<Link to="/" className="flex items-center gap-2 font-semibold">
						<Logo className="size-8" logoUrl={logoUrl} logoLightUrl={logoLightUrl} />
						<span>{appName}</span>
					</Link>
					<Link
						to="/"
						className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
					>
						<ArrowLeft className="size-3.5" />
						Home
					</Link>
				</div>
				<div className="flex w-full flex-1 flex-col justify-center space-y-6 max-w-md mx-auto py-8">
					{children}
				</div>
				<div className="mx-auto flex w-full max-w-md items-center justify-center gap-1 pb-6 text-xs text-muted-foreground sm:justify-end">
					<span>{whitelabeling?.footerText || "Powered by Servrix"}</span>
				</div>
			</div>
		</div>
	);
};
