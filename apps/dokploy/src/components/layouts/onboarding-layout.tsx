import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Zap } from "lucide-react";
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
		"Deploy apps, databases, and full-stack workspaces in seconds — zero DevOps overhead.";
	const logoUrl =
		whitelabeling?.loginLogoUrl || whitelabeling?.logoUrl || undefined;
	const logoLightUrl =
		whitelabeling?.loginLogoLightUrl ||
		whitelabeling?.logoLightUrl ||
		undefined;

	return (
		<div className="container relative min-h-svh flex-col items-center justify-center flex lg:max-w-none lg:grid lg:grid-cols-2 lg:px-0 w-full bg-background">
			<div className="relative hidden h-full flex-col overflow-hidden border-r border-border/60 p-10 text-foreground lg:flex">
				<div className="absolute inset-0 bg-[#0b0914]" />
				<div
					className="pointer-events-none absolute inset-0"
					style={{
						backgroundImage:
							"radial-gradient(circle at 20% 20%, rgba(124, 58, 237, 0.28), transparent 45%), radial-gradient(circle at 80% 80%, rgba(79, 70, 229, 0.2), transparent 50%)",
					}}
				/>
				<div
					className="pointer-events-none absolute inset-0 opacity-20"
					style={{
						backgroundImage:
							"linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
						backgroundSize: "36px 36px",
					}}
				/>
				<div className="relative z-20 flex items-center justify-between">
					<Link
						to="/"
						className="flex items-center text-lg font-semibold tracking-tight gap-3 text-white"
					>
						<Logo
							className="size-10"
							logoUrl={logoUrl}
							logoLightUrl={logoLightUrl}
						/>
						<span>{appName}</span>
						<span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
							Cloud PaaS
						</span>
					</Link>
					<Link
						to="/"
						className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
					>
						<ArrowLeft className="size-3.5" />
						Back to Home
					</Link>
				</div>

				<div className="relative z-20 my-auto max-w-md space-y-6">
					{leftPanel ?? (
						<>
							<div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
								<Sparkles className="size-3.5" />
								Zero-Config Cloud Orchestration
							</div>
							<h2 className="text-3xl font-bold tracking-tight text-white leading-tight">
								Push code. Go live with SSL &amp; observability.
							</h2>
							<p className="text-sm leading-relaxed text-zinc-400">
								{appDescription}
							</p>
							<div className="grid gap-3 pt-2">
								<div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
									<Zap className="size-4 text-violet-400 shrink-0" />
									<span className="text-sm text-zinc-200">
										Auto-builds React, Vue, Angular, Next.js, Python &amp; PHP
									</span>
								</div>
								<div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
									<ShieldCheck className="size-4 text-emerald-400 shrink-0" />
									<span className="text-sm text-zinc-200">
										Automated SSL, Traefik routing &amp; isolated workloads
									</span>
								</div>
								<div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
									<CheckCircle2 className="size-4 text-sky-400 shrink-0" />
									<span className="text-sm text-zinc-200">
										Live container logs, web terminal &amp; 1-click databases
									</span>
								</div>
							</div>
						</>
					)}
				</div>

				<div className="relative z-20 flex items-center justify-between text-xs text-zinc-500">
					<span>{whitelabeling?.footerText || "Servrix Cloud Platform"}</span>
					<span>Self-Hosted Infrastructure</span>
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
					<span>{whitelabeling?.footerText || "Powered by Servrix Cloud"}</span>
				</div>
			</div>
		</div>
	);
};
