import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	Check,
	ChevronDown,
	ChevronRight,
	Database,
	GitBranch,
	Globe,
	Layers,
	Lock,
	Minus,
	Play,
	RefreshCw,
	Server,
	ShieldCheck,
	Terminal,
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

const SERVICES_PREVIEW = [
	{
		name: "laxminiwas-web",
		stack: "React + Vite",
		branch: "main",
		commit: "8f31a9c",
		status: "Running",
		domain: "app.servrix.cloud",
		cpu: "4.2%",
		ram: "128 MB",
		duration: "14s",
	},
	{
		name: "billing-api",
		stack: "Python FastAPI",
		branch: "production",
		commit: "c17d40a",
		status: "Running",
		domain: "api.servrix.cloud",
		cpu: "9.8%",
		ram: "256 MB",
		duration: "19s",
	},
	{
		name: "client-portal",
		stack: "Next.js 16",
		branch: "main",
		commit: "4b90e2d",
		status: "Running",
		domain: "portal.servrix.cloud",
		cpu: "6.1%",
		ram: "312 MB",
		duration: "22s",
	},
	{
		name: "core-postgres",
		stack: "PostgreSQL 16",
		branch: "volume/nvme",
		commit: "healthy",
		status: "Running",
		domain: "internal:5432",
		cpu: "2.4%",
		ram: "420 MB",
		duration: "99.99%",
	},
] as const;

const PIPELINE_LOGS = [
	{ ts: "17:42:01", step: "FETCH", msg: "Pulling repository acme/laxminiwas-web@main (8f31a9c)" },
	{ ts: "17:42:03", step: "ANALYZE", msg: "Detected Vite + React (Node 24) — output directory: dist/" },
	{ ts: "17:42:11", step: "BUILD", msg: "pnpm install --frozen-lockfile && pnpm build (done in 8.1s)" },
	{ ts: "17:42:14", step: "IMAGE", msg: "Packaged static assets into hardened nginx:alpine container" },
	{ ts: "17:42:16", step: "PROXY", msg: "Traefik router updated & TLS certificate verified via Let's Encrypt" },
	{ ts: "17:42:17", step: "LIVE", msg: "Zero-downtime rollout complete → https://app.servrix.cloud (200 OK)" },
] as const;

const PIPELINE_STAGES = [
	{
		num: "01",
		label: "Connect Repository",
		cmd: "git push origin main",
		detail: "Link GitHub, GitLab, Bitbucket, or Gitea. Every push triggers a webhook build automatically.",
	},
	{
		num: "02",
		label: "Auto-Analyze Stack",
		cmd: "nixpacks detect ./",
		detail: "Zero-config detection for React, Vue, Angular, Next.js, Python, PHP, Go, or custom Dockerfiles.",
	},
	{
		num: "03",
		label: "Provision & Route",
		cmd: "traefik route --tls",
		detail: "Isolated container deployment, encrypted env injection, private DB networking, and instant SSL.",
	},
	{
		num: "04",
		label: "Monitor & Scale",
		cmd: "servrix logs --follow",
		detail: "Real-time WebSocket logs, interactive browser shell, CPU/RAM metrics, and multi-node scaling.",
	},
] as const;

const STACK_GROUPS = [
	{
		category: "Frontend Frameworks",
		items: ["React (Vite / CRA)", "Next.js SSR", "Vue & Nuxt", "Angular", "Static HTML / Astro"],
	},
	{
		category: "Backend Runtimes",
		items: ["Node.js / TypeScript", "Python (FastAPI / Django)", "PHP (Laravel / Core)", "Go", "Ruby / Rust / Java"],
	},
	{
		category: "Managed Databases",
		items: ["PostgreSQL 16", "Redis / Valkey", "MySQL 8", "MariaDB", "MongoDB & LibSQL"],
	},
	{
		category: "Deployment Modes",
		items: ["Nixpacks Auto-Build", "Railpack", "Custom Dockerfile", "Docker Compose", "Private Docker Registry"],
	},
] as const;

const FAQS = [
	{
		q: "Do I need to write Dockerfiles or Kubernetes YAML for my clients?",
		a: "No. Connect any GitHub repository and Servrix automatically detects the framework using Nixpacks or Railpack. If a repository already includes a Dockerfile or docker-compose.yml, Servrix builds and runs it natively.",
	},
	{
		q: "Can one server run React, Vue, Angular, Python, and PHP apps together?",
		a: "Yes. Every application runs in its own isolated container with dedicated environment variables, port mapping, and automatic reverse-proxy routing — so completely different client stacks run cleanly side by side.",
	},
	{
		q: "How are custom domains and HTTPS certificates handled?",
		a: "Point any domain A record to your server IP and add the domain in your app's Domains tab. Traefik automatically provisions and renews Let's Encrypt SSL certificates with HTTP-to-HTTPS redirection.",
	},
	{
		q: "Can I add more servers as my client workload grows?",
		a: "Yes. You can connect additional remote servers over SSH from the dashboard and deploy applications or databases directly onto dedicated client nodes while managing everything from one control plane.",
	},
] as const;

export const ServrixLanding = ({
	appName,
	isAuthenticated,
	isAdminPresent,
	isCloud,
	logoUrl,
	logoLightUrl,
}: ServrixLandingProps) => {
	const [consoleTab, setConsoleTab] = useState<"services" | "logs" | "metrics">("services");
	const [appCount, setAppCount] = useState<number>(8);
	const [openFaq, setOpenFaq] = useState<number | null>(0);

	const primaryHref = isAuthenticated
		? "/dashboard/home"
		: !isAdminPresent || isCloud
			? "/register"
			: "/login";
	const primaryLabel = isAuthenticated
		? "Open Console"
		: !isAdminPresent
			? "Setup Server"
			: isCloud
				? "Deploy for Free"
				: "Sign In";

	const hoursSavedMonthly = appCount * 6;
	const manualToolsReplaced = 7;

	return (
		<div className="min-h-screen bg-[#000000] text-zinc-100 antialiased selection:bg-white selection:text-black">
			{/* Top Architectural Navigation */}
			<header className="sticky top-0 z-50 border-b border-white/[0.08] bg-black/85 backdrop-blur-md">
				<div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
					<Link to="/" className="flex items-center gap-2.5">
						<Logo
							className="size-7"
							logoUrl={logoUrl}
							logoLightUrl={logoLightUrl}
						/>
						<span className="text-[15px] font-semibold tracking-tight text-white">
							{appName}
						</span>
					</Link>

					<nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-zinc-400">
						<a href="#workflow" className="hover:text-white transition-colors">
							Workflow
						</a>
						<a href="#problem" className="hover:text-white transition-colors">
							Comparison
						</a>
						<a href="#calculator" className="hover:text-white transition-colors">
							Efficiency
						</a>
						<a href="#stacks" className="hover:text-white transition-colors">
							Stacks
						</a>
						<a href="#faq" className="hover:text-white transition-colors">
							FAQ
						</a>
					</nav>

					<div className="flex items-center gap-2">
						{!isAuthenticated && isAdminPresent && (
							<Button
								asChild
								variant="ghost"
								size="sm"
								className="h-8 px-3 text-[13px] text-zinc-300 hover:text-white hover:bg-white/[0.07]"
							>
								<Link to="/login">Sign In</Link>
							</Button>
						)}
						<Button
							asChild
							size="sm"
							className="h-8 rounded-md bg-white px-3.5 text-[13px] font-medium text-black hover:bg-zinc-200 shadow-none"
						>
							<Link to={primaryHref} className="inline-flex items-center gap-1.5">
								{primaryLabel}
								<ArrowRight className="size-3.5" />
							</Link>
						</Button>
					</div>
				</div>
			</header>

			<main>
				{/* Hero Section — Pure Black Architectural Frame */}
				<section className="relative border-b border-white/[0.08]">
					{/* Subtle Top Spotlight (Monochrome White/Blue) */}
					<div
						aria-hidden
						className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
						style={{
							background:
								"radial-gradient(60% 50% at 50% 0%, rgba(59, 130, 246, 0.14) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 100%)",
						}}
					/>

					<div className="relative mx-auto max-w-[1280px] border-x border-white/[0.06] px-4 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
						<div className="mx-auto max-w-3xl text-center">
							<a
								href="#workflow"
								className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-zinc-300 hover:border-white/25 transition-colors"
							>
								<span className="size-1.5 rounded-full bg-emerald-400" />
								<span>Automated Cloud Deployment Engine</span>
								<span className="text-zinc-600">|</span>
								<span className="text-white inline-flex items-center gap-0.5">
									Explore <ChevronRight className="size-3" />
								</span>
							</a>

							<h1 className="mt-7 text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.05]">
								Deploy Your Project in Minutes.
								<span className="block text-zinc-400 mt-1">
									Zero DevOps Overhead.
								</span>
							</h1>

							<p className="mx-auto mt-6 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-zinc-400">
								Connect your GitHub repository, let {appName} detect your stack and
								provision containers, SSL, and databases automatically — from first
								commit to production on your own infrastructure.
							</p>

							<div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
								<Button
									asChild
									size="lg"
									className="w-full sm:w-auto h-11 rounded-md bg-white px-7 text-sm font-semibold text-black hover:bg-zinc-200 shadow-none"
								>
									<Link to={primaryHref} className="inline-flex items-center gap-2">
										{primaryLabel}
										<ArrowRight className="size-4" />
									</Link>
								</Button>
								<Button
									asChild
									variant="outline"
									size="lg"
									className="w-full sm:w-auto h-11 rounded-md border-white/15 bg-transparent px-7 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white"
								>
									<a href="#console-preview" className="inline-flex items-center gap-2">
										<Play className="size-3.5" />
										Live Platform Preview
									</a>
								</Button>
							</div>

							<div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
								<span>No Dockerfile required</span>
								<span>&bull;</span>
								<span>Auto-SSL via Traefik</span>
								<span>&bull;</span>
								<span>1-Click Postgres &amp; Redis</span>
								<span>&bull;</span>
								<span>Multi-Server Ready</span>
							</div>
						</div>

						{/* Full-Width Product Console Window */}
						<div id="console-preview" className="mt-14 scroll-mt-20">
							<div className="overflow-hidden rounded-xl border border-white/[0.12] bg-[#08080a] shadow-[0_30px_100px_rgba(0,0,0,0.9)]">
								{/* Window Header */}
								<div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0c0f] px-4 py-2.5">
									<div className="flex items-center gap-3">
										<div className="flex items-center gap-1.5">
											<span className="size-2.5 rounded-full bg-zinc-700" />
											<span className="size-2.5 rounded-full bg-zinc-700" />
											<span className="size-2.5 rounded-full bg-zinc-700" />
										</div>
										<div className="h-4 w-px bg-white/10" />
										<span className="font-mono text-xs text-zinc-400">
											console.{appName.toLowerCase()}.cloud / production
										</span>
									</div>

									<div className="flex items-center rounded-md border border-white/[0.08] bg-black p-0.5 text-xs">
										{(
											[
												{ id: "services", label: "Active Services" },
												{ id: "logs", label: "Build Stream" },
												{ id: "metrics", label: "Node Metrics" },
											] as const
										).map((tab) => (
											<button
												key={tab.id}
												type="button"
												onClick={() => setConsoleTab(tab.id)}
												className={cn(
													"rounded px-3 py-1 font-medium transition-colors",
													consoleTab === tab.id
														? "bg-white text-black"
														: "text-zinc-400 hover:text-white",
												)}
											>
												{tab.label}
											</button>
										))}
									</div>
								</div>

								{/* Window Body */}
								<div className="grid min-h-[340px] lg:grid-cols-12">
									{/* Mini Mock Sidebar */}
									<div className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-white/[0.08] bg-[#060608] p-4">
										<div className="space-y-1">
											<div className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
												Workspace
											</div>
											{[
												{ icon: Layers, label: "Projects", active: consoleTab === "services" },
												{ icon: Terminal, label: "Deployments", active: consoleTab === "logs" },
												{ icon: Server, label: "Cluster Nodes", active: consoleTab === "metrics" },
												{ icon: Database, label: "Databases", active: false },
												{ icon: Globe, label: "Domains & SSL", active: false },
												{ icon: Lock, label: "Env Secrets", active: false },
											].map((nav) => (
												<div
													key={nav.label}
													className={cn(
														"flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium",
														nav.active
															? "bg-white/[0.08] text-white border border-white/[0.08]"
															: "text-zinc-500",
													)}
												>
													<nav.icon className="size-3.5" />
													<span>{nav.label}</span>
												</div>
											))}
										</div>
										<div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3 text-[11px]">
											<div className="flex items-center justify-between text-zinc-400">
												<span>Primary Node</span>
												<span className="text-emerald-400 font-medium">Online</span>
											</div>
											<div className="mt-1 font-mono text-zinc-500">
												55 GiB RAM &bull; Docker Swarm
											</div>
										</div>
									</div>

									{/* Main Console Content */}
									<div className="lg:col-span-9 p-5 sm:p-6">
										{consoleTab === "services" && (
											<div>
												<div className="mb-4 flex items-center justify-between">
													<div>
														<h3 className="text-sm font-semibold text-white">
															Production Environment
														</h3>
														<p className="text-xs text-zinc-500">
															4 services healthy &bull; Auto-deploy enabled on push
														</p>
													</div>
													<span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
														<span className="size-1.5 rounded-full bg-emerald-400" />
														All Systems Operational
													</span>
												</div>

												<div className="divide-y divide-white/[0.07] rounded-lg border border-white/[0.08] bg-black/60">
													{SERVICES_PREVIEW.map((svc) => (
														<div
															key={svc.name}
															className="grid grid-cols-2 sm:grid-cols-12 items-center gap-3 px-4 py-3 text-xs"
														>
															<div className="col-span-1 sm:col-span-4 flex items-center gap-2.5 min-w-0">
																<span className="size-2 rounded-full bg-emerald-400 shrink-0" />
																<div className="min-w-0">
																	<div className="font-medium text-white truncate">
																		{svc.name}
																	</div>
																	<div className="text-[11px] text-zinc-500">
																		{svc.stack}
																	</div>
																</div>
															</div>
															<div className="hidden sm:flex sm:col-span-3 items-center gap-1.5 font-mono text-[11px] text-zinc-400">
																<GitBranch className="size-3 text-zinc-500" />
																<span>{svc.branch}</span>
																<span className="text-zinc-600">#{svc.commit}</span>
															</div>
															<div className="hidden sm:block sm:col-span-3 font-mono text-[11px] text-zinc-300 truncate">
																{svc.domain}
															</div>
															<div className="col-span-1 sm:col-span-2 text-right font-mono text-[11px] text-zinc-400">
																{svc.ram} &bull; {svc.cpu}
															</div>
														</div>
													))}
												</div>
											</div>
										)}

										{consoleTab === "logs" && (
											<div>
												<div className="mb-4 flex items-center justify-between">
													<div>
														<h3 className="text-sm font-semibold text-white">
															Deployment #48 &mdash; laxminiwas-web
														</h3>
														<p className="text-xs text-zinc-500">
															Triggered by git push to main &bull; Nixpacks builder
														</p>
													</div>
													<span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
														<RefreshCw className="size-3" />
														Completed in 16s
													</span>
												</div>
												<div className="space-y-2.5 rounded-lg border border-white/[0.08] bg-black p-4 font-mono text-xs">
													{PIPELINE_LOGS.map((line) => (
														<div
															key={line.ts}
															className="flex items-start gap-3 leading-relaxed"
														>
															<span className="text-zinc-600 shrink-0">
																{line.ts}
															</span>
															<span
																className={cn(
																	"w-16 shrink-0 text-[11px] font-semibold",
																	line.step === "LIVE"
																		? "text-emerald-400"
																		: "text-blue-400",
																)}
															>
																[{line.step}]
															</span>
															<span
																className={cn(
																	line.step === "LIVE"
																		? "text-emerald-300 font-medium"
																		: "text-zinc-300",
																)}
															>
																{line.msg}
															</span>
														</div>
													))}
												</div>
											</div>
										)}

										{consoleTab === "metrics" && (
											<div>
												<div className="mb-4 flex items-center justify-between">
													<div>
														<h3 className="text-sm font-semibold text-white">
															Server Telemetry &mdash; Production Node
														</h3>
														<p className="text-xs text-zinc-500">
															Real-time container &amp; host utilization
														</p>
													</div>
													<span className="font-mono text-xs text-zinc-400">
														Uptime 99.98%
													</span>
												</div>
												<div className="grid gap-3 sm:grid-cols-3 mb-4">
													{[
														{ label: "CPU Load", val: "14.2%", sub: "16 vCPU available" },
														{ label: "Memory Used", val: "4.8 GiB", sub: "of 55 GiB total" },
														{ label: "Disk Storage", val: "18.4 GiB", sub: "of 229 GiB NVMe" },
													].map((m) => (
														<div
															key={m.label}
															className="rounded-lg border border-white/[0.08] bg-black/70 p-3.5"
														>
															<div className="text-[11px] text-zinc-500">
																{m.label}
															</div>
															<div className="mt-1 text-xl font-bold font-mono text-white">
																{m.val}
															</div>
															<div className="mt-0.5 text-[11px] text-zinc-500">
																{m.sub}
															</div>
														</div>
													))}
												</div>
												<div className="rounded-lg border border-white/[0.08] bg-black p-4">
													<div className="mb-2 flex justify-between text-[11px] font-mono text-zinc-500">
														<span>TRAFFIC &amp; RESPONSE LATENCY (24H)</span>
														<span className="text-emerald-400">p95: 18ms</span>
													</div>
													<svg
														viewBox="0 0 600 80"
														className="w-full h-20 overflow-visible"
													>
														<path
															d="M0 62 L50 56 L100 58 L150 42 L200 48 L250 35 L300 39 L350 28 L400 32 L450 22 L500 26 L550 18 L600 20"
															fill="none"
															stroke="#3b82f6"
															strokeWidth="2"
														/>
														<path
															d="M0 62 L50 56 L100 58 L150 42 L200 48 L250 35 L300 39 L350 28 L400 32 L450 22 L500 26 L550 18 L600 20 L600 80 L0 80 Z"
															fill="rgba(59, 130, 246, 0.1)"
														/>
													</svg>
												</div>
											</div>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Section 2: Problem vs Solution (Kuberns Architectural Split Grid) */}
				<section id="problem" className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06]">
						<div className="border-b border-white/[0.08] px-4 py-14 sm:px-8">
							<p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
								01 / The Bottleneck
							</p>
							<h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
								Your cloud pipeline shouldn&apos;t take more time than your product.
							</h2>
						</div>

						<div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
							<div className="p-6 sm:p-10 bg-[#050506]">
								<div className="flex items-center justify-between mb-6">
									<span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
										Manual DevOps Setup
									</span>
									<span className="font-mono text-xs text-zinc-500">
										~4–6 hrs per project
									</span>
								</div>
								<ul className="space-y-4 text-sm text-zinc-400">
									{[
										"Hand-writing Dockerfiles & multi-stage builds for every client stack",
										"Configuring Nginx/Traefik server blocks & debugging SSL renewals",
										"Managing separate CI runners, secret stores, and log aggregators",
										"SSH-ing into production servers to inspect crashed containers",
										"Manually provisioning and backing up PostgreSQL & Redis instances",
									].map((item) => (
										<li key={item} className="flex items-start gap-3">
											<Minus className="size-4 text-zinc-600 shrink-0 mt-0.5" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							</div>

							<div className="p-6 sm:p-10 bg-[#08080b]">
								<div className="flex items-center justify-between mb-6">
									<span className="font-mono text-xs uppercase tracking-wider text-white">
										{appName} Autopilot
									</span>
									<span className="font-mono text-xs text-emerald-400">
										~45 sec deploy
									</span>
								</div>
								<ul className="space-y-4 text-sm text-zinc-200">
									{[
										"Connect GitHub once — auto-detects React, Vue, Angular, Python, PHP & Node",
										"Instant Traefik reverse proxy, custom domains & Let's Encrypt HTTPS",
										"Built-in webhooks, encrypted env secrets, RBAC, and S3 backups",
										"Live WebSocket build streams and in-browser container terminal",
										"1-click managed PostgreSQL, MySQL, MariaDB, Redis & MongoDB",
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

				{/* Section 3: 4-Stage Automated Pipeline */}
				<section id="workflow" className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06]">
						<div className="border-b border-white/[0.08] px-4 py-14 sm:px-8">
							<p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
								02 / How It Works
							</p>
							<h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
								From Git push to live HTTPS URL in four steps.
							</h2>
						</div>

						<div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
							{PIPELINE_STAGES.map((stage) => (
								<div
									key={stage.num}
									className="flex flex-col justify-between p-6 sm:p-7 hover:bg-white/[0.02] transition-colors"
								>
									<div>
										<div className="font-mono text-xs text-zinc-500">
											{stage.num}
										</div>
										<h3 className="mt-3 text-base font-semibold text-white">
											{stage.label}
										</h3>
										<p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
											{stage.detail}
										</p>
									</div>
									<div className="mt-6 rounded border border-white/[0.08] bg-[#0a0a0c] px-3 py-2 font-mono text-[11px] text-zinc-300">
										$ {stage.cmd}
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Section 4: Interactive Efficiency Calculator (Kuberns Signature) */}
				<section id="calculator" className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06] px-4 py-16 sm:px-8 sm:py-20">
						<div className="grid gap-10 lg:grid-cols-12 items-center">
							<div className="lg:col-span-6">
								<p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
									03 / Cloud Efficiency
								</p>
								<h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
									Scale client projects without scaling DevOps headcount.
								</h2>
								<p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
									Every new client stack normally costs hours of containerization,
									SSL setup, and server maintenance. Estimate how much engineering
									time {appName} gives back each month.
								</p>

								<div className="mt-8 rounded-xl border border-white/[0.1] bg-[#070709] p-5">
									<div className="flex items-center justify-between text-sm">
										<span className="text-zinc-300 font-medium">
											Active Apps &amp; Services
										</span>
										<span className="font-mono text-lg font-bold text-white">
											{appCount} apps
										</span>
									</div>
									<input
										type="range"
										min={1}
										max={40}
										value={appCount}
										onChange={(e) => setAppCount(Number(e.target.value))}
										className="mt-4 w-full accent-white cursor-pointer"
									/>
									<div className="mt-2 flex justify-between font-mono text-[11px] text-zinc-600">
										<span>1 app</span>
										<span>20 apps</span>
										<span>40 apps</span>
									</div>
								</div>
							</div>

							<div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
								<div className="rounded-xl border border-white/[0.1] bg-[#08080a] p-6">
									<div className="font-mono text-xs text-zinc-500 uppercase">
										DevOps Time Saved
									</div>
									<div className="mt-3 text-4xl font-bold tracking-tight text-white font-mono">
										{hoursSavedMonthly} hrs
									</div>
									<p className="mt-2 text-xs text-zinc-400">
										Saved every month on CI/CD, SSL renewals, and server config.
									</p>
								</div>
								<div className="rounded-xl border border-white/[0.1] bg-[#08080a] p-6">
									<div className="font-mono text-xs text-zinc-500 uppercase">
										Tools Consolidated
									</div>
									<div className="mt-3 text-4xl font-bold tracking-tight text-white font-mono">
										{manualToolsReplaced} → 1
									</div>
									<p className="mt-2 text-xs text-zinc-400">
										Replaces external CI, proxy scripts, cron hosts, &amp; log tools.
									</p>
								</div>
								<div className="sm:col-span-2 rounded-xl border border-white/[0.1] bg-[#08080a] p-6 flex items-center justify-between gap-4">
									<div>
										<div className="text-sm font-semibold text-white">
											Zero Per-Seat Cloud Markup
										</div>
										<div className="mt-1 text-xs text-zinc-400">
											Run on your own bare-metal or VPS servers with full root control.
										</div>
									</div>
									<ShieldCheck className="size-6 text-emerald-400 shrink-0" />
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Section 5: Supported Stacks Matrix */}
				<section id="stacks" className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06]">
						<div className="border-b border-white/[0.08] px-4 py-14 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
							<div>
								<p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
									04 / Universal Runtime
								</p>
								<h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
									Every framework your clients ship.
								</h2>
							</div>
							<p className="max-w-md text-sm text-zinc-400">
								Built-in Nixpacks, Railpack, Paketo Buildpacks, Static Nginx, and native
								Dockerfile execution.
							</p>
						</div>

						<div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
							{STACK_GROUPS.map((group) => (
								<div key={group.category} className="p-6 sm:p-7">
									<div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
										{group.category}
									</div>
									<ul className="space-y-2.5 text-sm text-zinc-200">
										{group.items.map((item) => (
											<li
												key={item}
												className="flex items-center justify-between border-b border-white/[0.05] pb-2 last:border-0 last:pb-0"
											>
												<span>{item}</span>
												<ArrowUpRight className="size-3.5 text-zinc-600" />
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Section 6: FAQ Accordion */}
				<section id="faq" className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06] px-4 py-16 sm:px-8 sm:py-20">
						<div className="grid gap-10 lg:grid-cols-12">
							<div className="lg:col-span-4">
								<p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
									05 / FAQ
								</p>
								<h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
									Common questions.
								</h2>
								<p className="mt-3 text-sm text-zinc-400">
									Everything you need to know about running {appName} in production.
								</p>
							</div>

							<div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
								{FAQS.map((item, idx) => {
									const isOpen = openFaq === idx;
									return (
										<div key={item.q}>
											<button
												type="button"
												onClick={() => setOpenFaq(isOpen ? null : idx)}
												className="flex w-full items-center justify-between py-5 text-left text-sm sm:text-base font-medium text-white hover:text-zinc-300 transition-colors"
											>
												<span>{item.q}</span>
												<ChevronDown
													className={cn(
														"size-4 text-zinc-500 shrink-0 transition-transform",
														isOpen && "rotate-180 text-white",
													)}
												/>
											</button>
											{isOpen && (
												<p className="pb-5 text-sm leading-relaxed text-zinc-400">
													{item.a}
												</p>
											)}
										</div>
									);
								})}
							</div>
						</div>
					</div>
				</section>

				{/* Final CTA */}
				<section className="border-b border-white/[0.08]">
					<div className="mx-auto max-w-[1280px] border-x border-white/[0.06] px-4 py-20 text-center sm:px-8">
						<h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
							Start deploying in minutes.
						</h2>
						<p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-zinc-400">
							Open your {appName} console, connect GitHub, and push your first application live.
						</p>
						<div className="mt-8 flex items-center justify-center gap-3">
							<Button
								asChild
								size="lg"
								className="h-11 rounded-md bg-white px-8 text-sm font-semibold text-black hover:bg-zinc-200 shadow-none"
							>
								<Link to={primaryHref} className="inline-flex items-center gap-2">
									{primaryLabel}
									<ArrowRight className="size-4" />
								</Link>
							</Button>
						</div>
					</div>
				</section>
			</main>

			<footer className="bg-black py-8">
				<div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-8 text-xs text-zinc-500">
					<div className="flex items-center gap-2.5">
						<Logo className="size-5" logoUrl={logoUrl} logoLightUrl={logoLightUrl} />
						<span className="font-medium text-zinc-300">{appName}</span>
						<span>&bull; Cloud Deployment Platform</span>
					</div>
					<div className="flex items-center gap-6">
						<Link to="/login" className="hover:text-white transition-colors">
							Console
						</Link>
						<a href="#workflow" className="hover:text-white transition-colors">
							Workflow
						</a>
						<a href="#stacks" className="hover:text-white transition-colors">
							Stacks
						</a>
						<a href="#faq" className="hover:text-white transition-colors">
							FAQ
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
};
