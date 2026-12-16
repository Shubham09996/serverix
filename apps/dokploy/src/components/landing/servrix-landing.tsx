import { Link } from "@tanstack/react-router";
import {
	Activity,
	ArrowRight,
	Check,
	ChevronRight,
	Database,
	Globe,
	Layers,
	Lock,
	Play,
	Rocket,
	Server,
	Sparkles,
	Terminal,
	X,
	Zap,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "~/components/shared/logo";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

interface ServrixLandingProps {
	appName: string;
	isAuthenticated: boolean;
	isAdminPresent: boolean;
	isCloud: boolean;
	logoUrl?: string;
	logoLightUrl?: string;
}

const CONSOLE_PRESETS = [
	{
		id: "react",
		label: "React + Vite",
		repo: "acme/laxminiwas-web",
		branch: "main",
		builder: "Nixpacks v1.41",
		port: "80",
		url: "https://laxminiwas.servrix.cloud",
		logs: [
			{ tag: "git", text: "Cloned acme/laxminiwas-web@main (commit 8f31a9c)" },
			{ tag: "detect", text: "Detected Vite + React SPA (publish: dist)" },
			{ tag: "build", text: "pnpm install && pnpm build  ✓ 14.2s" },
			{ tag: "pack", text: "Packaged static assets into nginx:alpine" },
			{ tag: "proxy", text: "Traefik TLS certificate issued (Let's Encrypt)" },
			{ tag: "live", text: "Deployment live at https://laxminiwas.servrix.cloud" },
		],
	},
	{
		id: "nextjs",
		label: "Next.js SSR",
		repo: "acme/commerce-app",
		branch: "production",
		builder: "Railpack v0.15",
		port: "3000",
		url: "https://shop.servrix.cloud",
		logs: [
			{ tag: "git", text: "Cloned acme/commerce-app@production (commit 4b90e2d)" },
			{ tag: "detect", text: "Detected Next.js 16 App Router (Node 24)" },
			{ tag: "build", text: "next build — 42 static & dynamic routes ✓ 21.8s" },
			{ tag: "env", text: "Injected 12 AES-256 encrypted environment secrets" },
			{ tag: "proxy", text: "Zero-downtime rolling swap on port 3000" },
			{ tag: "live", text: "Deployment live at https://shop.servrix.cloud" },
		],
	},
	{
		id: "python",
		label: "Python FastAPI",
		repo: "acme/ai-gateway",
		branch: "main",
		builder: "Nixpacks v1.41",
		port: "8000",
		url: "https://api.servrix.cloud",
		logs: [
			{ tag: "git", text: "Cloned acme/ai-gateway@main (commit c17d40a)" },
			{ tag: "detect", text: "Detected Python 3.12 + requirements.txt" },
			{ tag: "build", text: "Installed uvicorn, fastapi, pydantic ✓ 11.4s" },
			{ tag: "net", text: "Connected internal network to postgres & redis" },
			{ tag: "proxy", text: "Healthcheck /health 200 OK — Traefik route active" },
			{ tag: "live", text: "Deployment live at https://api.servrix.cloud" },
		],
	},
	{
		id: "postgres",
		label: "PostgreSQL 16",
		repo: "Managed Database",
		branch: "HA Volume",
		builder: "Servrix Engine",
		port: "5432",
		url: "postgres://servrix:***@db.internal:5432/prod",
		logs: [
			{ tag: "vol", text: "Provisioned persistent volume pg-prod-data (NVMe)" },
			{ tag: "init", text: "Initialized PostgreSQL 16 cluster with TLS" },
			{ tag: "net", text: "Attached to private internal overlay network" },
			{ tag: "cron", text: "Scheduled automated daily encrypted S3 backups" },
			{ tag: "metric", text: "Live CPU, memory & IOPS telemetry active" },
			{ tag: "live", text: "Ready: Internal connection string injected" },
		],
	},
] as const;

const WORKFLOW_STEPS = [
	{
		step: "01",
		title: "Connect",
		headline: "Link your Git repository or Docker registry in seconds.",
		description:
			"Connect GitHub, GitLab, Bitbucket, Gitea, or raw Docker images with one click. Automatic webhook listeners trigger instant builds whenever your team pushes code.",
		highlights: [
			"Zero-config GitHub App & OAuth integration",
			"Private repositories, monorepos & custom build paths",
			"Instant preview deployments on every pull request",
		],
	},
	{
		step: "02",
		title: "Configure",
		headline: "Auto-detected builds without fighting YAML or Dockerfiles.",
		description:
			"Servrix inspects your codebase and picks the optimal builder — Nixpacks, Railpack, Buildpacks, Static SPA, or your custom Dockerfile — while injecting encrypted secrets.",
		highlights: [
			"Auto-detects React, Vue, Angular, Next.js, Python, PHP & Go",
			"Shared project & service-level environment variables",
			"1-click PostgreSQL, MySQL, MariaDB, Redis & MongoDB",
		],
	},
	{
		step: "03",
		title: "Operate",
		headline: "Monitor, scale & debug from one unified dark console.",
		description:
			"Inspect real-time container logs, jump into an interactive web terminal, rotate SSL certificates automatically, and scale across remote servers without SSH headaches.",
		highlights: [
			"Automated Let's Encrypt HTTPS & custom domains",
			"Live WebSocket logs, shell terminal & resource charts",
			"Scheduled cron jobs, automated S3 backups & rollbacks",
		],
	},
] as const;

const STACKS = [
	{ name: "React & Vite", kind: "Frontend SPA", tag: "Nixpacks / Static" },
	{ name: "Next.js", kind: "Full-Stack SSR", tag: "Auto Node" },
	{ name: "Vue & Nuxt", kind: "Frontend / SSR", tag: "Auto Detect" },
	{ name: "Angular", kind: "Enterprise SPA", tag: "Nginx Dist" },
	{ name: "Python", kind: "FastAPI / Django", tag: "Pip / Poetry" },
	{ name: "PHP", kind: "Laravel / WordPress", tag: "Composer" },
	{ name: "Node.js & Go", kind: "APIs & Workers", tag: "Railpack" },
	{ name: "Docker & Compose", kind: "Multi-Container", tag: "Native Swarm" },
] as const;

const DATABASES = [
	"PostgreSQL 16",
	"Redis / Valkey",
	"MySQL 8",
	"MariaDB",
	"MongoDB",
	"LibSQL",
] as const;

export const ServrixLanding = ({
	appName,
	isAuthenticated,
	isAdminPresent,
	isCloud,
	logoUrl,
	logoLightUrl,
}: ServrixLandingProps) => {
	const [activePreset, setActivePreset] = useState<string>(CONSOLE_PRESETS[0].id);
	const [activeStep, setActiveStep] = useState<number>(0);

	const preset =
		CONSOLE_PRESETS.find((p) => p.id === activePreset) ?? CONSOLE_PRESETS[0];
	const currentStep = WORKFLOW_STEPS[activeStep] ?? WORKFLOW_STEPS[0];

	const primaryHref = isAuthenticated
		? "/dashboard/home"
		: !isAdminPresent || isCloud
			? "/register"
			: "/login";
	const primaryLabel = isAuthenticated
		? "Open Console"
		: !isAdminPresent
			? "Setup Your Server"
			: isCloud
				? "Start Deploying Free"
				: "Sign In to Console";

	return (
		<div className="min-h-screen bg-[#09090d] text-zinc-100 selection:bg-violet-500/30 selection:text-white overflow-x-hidden">
			{/* Ambient Background Glow */}
			<div
				aria-hidden
				className="pointer-events-none fixed inset-0 z-0"
				style={{
					backgroundImage:
						"radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124, 58, 237, 0.24), transparent), radial-gradient(circle at 85% 30%, rgba(79, 70, 229, 0.12), transparent 40%)",
				}}
			/>

			{/* Sticky Glass Navbar */}
			<header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090d]/80 backdrop-blur-xl">
				<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
					<Link to="/" className="flex items-center gap-3">
						<Logo
							className="size-9"
							logoUrl={logoUrl}
							logoLightUrl={logoLightUrl}
						/>
						<div className="flex items-center gap-2">
							<span className="text-lg font-bold tracking-tight text-white">
								{appName}
							</span>
							<span className="hidden sm:inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
								PaaS
							</span>
						</div>
					</Link>

					<nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
						<a
							href="#comparison"
							className="hover:text-white transition-colors"
						>
							Why {appName}
						</a>
						<a
							href="#how-it-works"
							className="hover:text-white transition-colors"
						>
							How It Works
						</a>
						<a href="#stacks" className="hover:text-white transition-colors">
							Stacks
						</a>
						<a
							href="#architecture"
							className="hover:text-white transition-colors"
						>
							Platform
						</a>
					</nav>

					<div className="flex items-center gap-2.5">
						{!isAuthenticated && isAdminPresent && (
							<Button
								asChild
								variant="ghost"
								size="sm"
								className="text-zinc-300 hover:text-white hover:bg-white/[0.06]"
							>
								<Link to="/login">Sign In</Link>
							</Button>
						)}
						<Button
							asChild
							size="sm"
							className="bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_24px_rgba(124,58,237,0.4)] border border-violet-400/30"
						>
							<Link to={primaryHref} className="inline-flex items-center gap-1.5">
								{primaryLabel}
								<ArrowRight className="size-3.5" />
							</Link>
						</Button>
					</div>
				</div>
			</header>

			<main className="relative z-10">
				{/* Hero Section */}
				<section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 opacity-[0.16]"
						style={{
							backgroundImage:
								"linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
							backgroundSize: "48px 48px",
							maskImage:
								"radial-gradient(ellipse 75% 65% at 50% 35%, black, transparent)",
						}}
					/>

					<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-3xl text-center">
							<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
								<span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
								Zero-Config Cloud Deployment Engine &bull; Self-Hosted &amp; Multi-Node
							</div>

							<h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
								Deploying Software{" "}
								<span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
									Shouldn&apos;t Be Hard.
								</span>
							</h1>

							<p className="mt-6 text-base sm:text-lg leading-relaxed text-zinc-400">
								Skip manual Dockerfiles, reverse-proxy configs, and brittle CI/CD scripts.
								Connect your repository, let {appName} auto-build any stack, and ship to
								production with instant SSL, databases, and real-time logs.
							</p>

							<div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
								<Button
									asChild
									size="lg"
									className="w-full sm:w-auto h-12 px-7 text-base bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_32px_rgba(124,58,237,0.45)] border border-violet-400/30"
								>
									<Link to={primaryHref} className="inline-flex items-center gap-2">
										<Rocket className="size-4" />
										{primaryLabel}
									</Link>
								</Button>
								<Button
									asChild
									variant="outline"
									size="lg"
									className="w-full sm:w-auto h-12 px-7 text-base border-white/15 bg-white/[0.03] text-zinc-200 hover:bg-white/[0.08] hover:text-white"
								>
									<a href="#how-it-works" className="inline-flex items-center gap-2">
										<Play className="size-3.5" />
										See How It Works
									</a>
								</Button>
							</div>
						</div>

						{/* Interactive Live Console Preview */}
						<div className="mx-auto mt-14 max-w-5xl">
							<div className="rounded-2xl border border-white/10 bg-[#101016]/95 p-2 shadow-[0_28px_90px_rgba(0,0,0,0.75),0_0_60px_rgba(124,58,237,0.14)] backdrop-blur-xl">
								{/* Console Top Bar */}
								<div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
									<div className="flex items-center gap-2">
										<span className="size-3 rounded-full bg-rose-500/80" />
										<span className="size-3 rounded-full bg-amber-400/80" />
										<span className="size-3 rounded-full bg-emerald-400/80" />
										<span className="ml-3 font-mono text-xs text-zinc-400">
											{appName.toLowerCase()}-deploy &mdash; pipeline
										</span>
									</div>
									<div className="flex flex-wrap items-center gap-1.5">
										{CONSOLE_PRESETS.map((item) => (
											<button
												key={item.id}
												type="button"
												onClick={() => setActivePreset(item.id)}
												className={cn(
													"rounded-lg px-2.5 py-1 text-xs font-medium transition-all",
													activePreset === item.id
														? "bg-violet-600 text-white shadow-sm"
														: "bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-200",
												)}
											>
												{item.label}
											</button>
										))}
									</div>
								</div>

								{/* Console Body */}
								<div className="grid gap-4 p-4 lg:grid-cols-12">
									<div className="lg:col-span-4 space-y-3 rounded-xl border border-white/[0.07] bg-[#0b0b10] p-4">
										<div className="flex items-center justify-between">
											<span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
												Deployment Spec
											</span>
											<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
												<span className="size-1.5 rounded-full bg-emerald-400" />
												Healthy
											</span>
										</div>
										<div className="space-y-2.5 text-xs">
											<div className="flex justify-between gap-2 border-b border-white/[0.05] pb-2">
												<span className="text-zinc-500">Source</span>
												<span className="font-mono text-zinc-200 truncate">
													{preset.repo}
												</span>
											</div>
											<div className="flex justify-between gap-2 border-b border-white/[0.05] pb-2">
												<span className="text-zinc-500">Branch</span>
												<span className="font-mono text-violet-300">
													{preset.branch}
												</span>
											</div>
											<div className="flex justify-between gap-2 border-b border-white/[0.05] pb-2">
												<span className="text-zinc-500">Builder</span>
												<span className="font-mono text-zinc-200">
													{preset.builder}
												</span>
											</div>
											<div className="flex justify-between gap-2 border-b border-white/[0.05] pb-2">
												<span className="text-zinc-500">Port</span>
												<span className="font-mono text-zinc-200">
													{preset.port}
												</span>
											</div>
											<div className="pt-1">
												<span className="text-zinc-500 block mb-1">
													Live Endpoint
												</span>
												<div className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1.5 font-mono text-[11px] text-violet-200 truncate">
													{preset.url}
												</div>
											</div>
										</div>
									</div>

									<div className="lg:col-span-8 rounded-xl border border-white/[0.07] bg-[#07070b] p-4 font-mono text-xs">
										<div className="mb-3 flex items-center justify-between text-[11px] text-zinc-500">
											<span>REAL-TIME BUILD STREAM</span>
											<span className="text-emerald-400">0 warnings &bull; 0 errors</span>
										</div>
										<div className="space-y-2.5">
											{preset.logs.map((entry, idx) => (
												<div
													key={entry.tag}
													className="flex items-start gap-3 leading-relaxed"
												>
													<span className="text-zinc-600 select-none w-5 text-right">
														0{idx + 1}
													</span>
													<span
														className={cn(
															"shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase",
															entry.tag === "live"
																? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
																: "bg-white/[0.06] text-violet-300",
														)}
													>
														{entry.tag}
													</span>
													<span
														className={cn(
															entry.tag === "live"
																? "text-emerald-300 font-medium"
																: "text-zinc-300",
														)}
													>
														{entry.text}
													</span>
												</div>
											))}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Manual Way vs Servrix Way (Kuberns Style) */}
				<section id="comparison" className="border-t border-white/[0.06] py-20 sm:py-24">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-2xl text-center mb-14">
							<p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
								Why Teams Switch
							</p>
							<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
								From fragmented DevOps to one unified workflow
							</h2>
							<p className="mt-3 text-sm sm:text-base text-zinc-400">
								Stop stitching together SSH scripts, reverse proxies, and log viewers.
							</p>
						</div>

						<div className="grid gap-6 lg:grid-cols-2">
							{/* Manual Way */}
							<div className="rounded-2xl border border-white/[0.08] bg-[#101015] p-7">
								<div className="mb-5 flex items-center justify-between">
									<span className="text-sm font-semibold text-zinc-300">
										The Manual Way
									</span>
									<span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-400 border border-rose-500/20">
										Hours of Setup
									</span>
								</div>
								<ul className="space-y-3.5 text-sm text-zinc-400">
									{[
										"Write & maintain custom Dockerfiles for every client framework",
										"Manually configure Nginx/Traefik server blocks & Let's Encrypt cron",
										"Debug crashed containers by SSHing into servers & grepping logs",
										"Manage separate scripts for Postgres backups, Redis, & env secrets",
										"Maintain brittle GitHub Actions pipelines for every new project",
									].map((item) => (
										<li key={item} className="flex items-start gap-3">
											<X className="size-4 text-rose-400 shrink-0 mt-0.5" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>

							{/* Servrix Way */}
							<div className="relative rounded-2xl border border-violet-500/35 bg-gradient-to-b from-violet-950/30 to-[#101016] p-7 shadow-[0_0_50px_rgba(124,58,237,0.12)]">
								<div className="mb-5 flex items-center justify-between">
									<span className="text-sm font-semibold text-white inline-flex items-center gap-2">
										<Sparkles className="size-4 text-violet-400" />
										The {appName} Way
									</span>
									<span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 border border-emerald-500/30">
										Live in Seconds
									</span>
								</div>
								<ul className="space-y-3.5 text-sm text-zinc-200">
									{[
										"Auto-detects React, Vue, Angular, Next.js, Python, PHP & Docker",
										"Automatic Traefik reverse proxy, custom domains & Let's Encrypt SSL",
										"Real-time WebSocket build logs, container stats & browser terminal",
										"1-click PostgreSQL, MySQL, MariaDB, Redis & MongoDB with S3 backups",
										"Auto-deploy on git push with zero-downtime rollouts & rollbacks",
									].map((item) => (
										<li key={item} className="flex items-start gap-3">
											<Check className="size-4 text-emerald-400 shrink-0 mt-0.5" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* 3-Step Flow: Connect -> Configure -> Operate */}
				<section id="how-it-works" className="border-t border-white/[0.06] py-20 sm:py-24">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-2xl text-center mb-12">
							<p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
								3-Step Pipeline
							</p>
							<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
								Connect. Configure. Operate.
							</h2>
						</div>

						<div className="grid gap-8 lg:grid-cols-12 items-start">
							<div className="lg:col-span-5 space-y-3">
								{WORKFLOW_STEPS.map((item, idx) => (
									<button
										key={item.step}
										type="button"
										onClick={() => setActiveStep(idx)}
										className={cn(
											"w-full text-left rounded-2xl border p-5 transition-all",
											activeStep === idx
												? "border-violet-500/50 bg-violet-500/10 shadow-[0_0_30px_rgba(124,58,237,0.12)]"
												: "border-white/[0.07] bg-[#101015] hover:border-white/15",
										)}
									>
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-3">
												<span
													className={cn(
														"font-mono text-xs font-bold px-2 py-0.5 rounded",
														activeStep === idx
															? "bg-violet-600 text-white"
															: "bg-white/[0.06] text-zinc-400",
													)}
												>
													{item.step}
												</span>
												<span className="text-base font-semibold text-white">
													{item.title}
												</span>
											</div>
											<ChevronRight
												className={cn(
													"size-4 transition-transform",
													activeStep === idx
														? "text-violet-400 translate-x-0.5"
														: "text-zinc-600",
												)}
											/>
										</div>
										<p className="mt-2 text-xs text-zinc-400 leading-relaxed">
											{item.headline}
										</p>
									</button>
								))}
							</div>

							<div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#101016] p-7 sm:p-9">
								<div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
									Step {currentStep.step} &bull; {currentStep.title}
								</div>
								<h3 className="mt-4 text-2xl font-bold text-white">
									{currentStep.headline}
								</h3>
								<p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
									{currentStep.description}
								</p>
								<div className="mt-6 space-y-3 border-t border-white/[0.07] pt-6">
									{currentStep.highlights.map((h) => (
										<div key={h} className="flex items-center gap-3 text-sm text-zinc-200">
											<div className="flex size-6 items-center justify-center rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 shrink-0">
												<Check className="size-3.5" />
											</div>
											<span>{h}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Supported Stacks & Databases */}
				<section id="stacks" className="border-t border-white/[0.06] py-20 sm:py-24">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-2xl text-center mb-12">
							<p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
								Any Language. Any Client.
							</p>
							<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
								Built for modern full-stack teams
							</h2>
							<p className="mt-3 text-sm sm:text-base text-zinc-400">
								Deploy every client stack from static SPAs to multi-container backends and managed databases.
							</p>
						</div>

						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							{STACKS.map((stack) => (
								<div
									key={stack.name}
									className="rounded-xl border border-white/[0.08] bg-[#101016] p-5 hover:border-violet-500/40 transition-colors"
								>
									<div className="flex items-center justify-between">
										<span className="text-sm font-semibold text-white">
											{stack.name}
										</span>
										<span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-violet-300">
											{stack.tag}
										</span>
									</div>
									<p className="mt-1.5 text-xs text-zinc-400">{stack.kind}</p>
								</div>
							))}
						</div>

						<div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0e0e14] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
							<div className="flex items-center gap-3">
								<div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300">
									<Database className="size-5" />
								</div>
								<div>
									<div className="text-sm font-semibold text-white">
										1-Click Managed Databases
									</div>
									<div className="text-xs text-zinc-400">
										Private overlay networking &amp; automated encrypted backups
									</div>
								</div>
							</div>
							<div className="flex flex-wrap gap-2">
								{DATABASES.map((db) => (
									<span
										key={db}
										className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
									>
										{db}
									</span>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* Coolify-Inspired Bento Platform Grid */}
				<section id="architecture" className="border-t border-white/[0.06] py-20 sm:py-24">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="mx-auto max-w-2xl text-center mb-12">
							<p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
								Everything Included
							</p>
							<h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
								Production infrastructure out of the box
							</h2>
						</div>

						<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
							{[
								{
									icon: Globe,
									title: "Traefik Reverse Proxy & SSL",
									desc: "Automatic domain routing, Let's Encrypt HTTPS certificates, HTTP/3, and wildcard subdomains.",
								},
								{
									icon: Terminal,
									title: "Live Logs & Web Terminal",
									desc: "Stream real-time build and container logs or open an interactive shell directly in your browser.",
								},
								{
									icon: Server,
									title: "Multi-Server Orchestration",
									desc: "Connect unlimited remote VPS nodes via SSH and deploy apps across clusters from one dashboard.",
								},
								{
									icon: Lock,
									title: "Encrypted Secrets & RBAC",
									desc: "Project & service-level env vars, role-based team access, 2FA, passkeys, and audit trails.",
								},
								{
									icon: Activity,
									title: "Server & Container Metrics",
									desc: "Track CPU, RAM, disk, and network utilization in real time with instant health alerts.",
								},
								{
									icon: Layers,
									title: "Automated Backups & Crons",
									desc: "Schedule S3-compatible database/volume backups, Docker cleanup, and recurring tasks.",
								},
							].map((feat) => (
								<div
									key={feat.title}
									className="rounded-2xl border border-white/[0.08] bg-[#101016] p-6 hover:border-violet-500/35 transition-colors"
								>
									<div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-300">
										<feat.icon className="size-5" />
									</div>
									<h3 className="text-base font-semibold text-white">
										{feat.title}
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-zinc-400">
										{feat.desc}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Final CTA Banner */}
				<section className="border-t border-white/[0.06] py-20">
					<div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
						<div className="relative overflow-hidden rounded-3xl border border-violet-500/35 bg-gradient-to-br from-violet-950/60 via-[#121020] to-[#0b0b12] px-6 py-14 text-center sm:px-12 shadow-[0_0_80px_rgba(124,58,237,0.18)]">
							<h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
								Ready to deploy with {appName}?
							</h2>
							<p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-zinc-300">
								Launch your applications, databases, and client workspaces in minutes on your own infrastructure.
							</p>
							<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
								<Button
									asChild
									size="lg"
									className="h-12 px-8 text-base bg-violet-600 hover:bg-violet-500 text-white shadow-[0_0_32px_rgba(124,58,237,0.45)]"
								>
									<Link to={primaryHref} className="inline-flex items-center gap-2">
										<Zap className="size-4" />
										{primaryLabel}
									</Link>
								</Button>
							</div>
						</div>
					</div>
				</section>
			</main>

			<footer className="relative z-10 border-t border-white/[0.07] py-8">
				<div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-zinc-500">
					<div className="flex items-center gap-2.5">
						<Logo className="size-6" logoUrl={logoUrl} logoLightUrl={logoLightUrl} />
						<span className="font-medium text-zinc-300">{appName} Cloud</span>
						<span>&bull; Self-Hosted PaaS</span>
					</div>
					<div className="flex items-center gap-6">
						<Link to="/login" className="hover:text-zinc-200 transition-colors">
							Console Login
						</Link>
						<a href="#how-it-works" className="hover:text-zinc-200 transition-colors">
							Pipeline
						</a>
						<a href="#stacks" className="hover:text-zinc-200 transition-colors">
							Supported Stacks
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
};
