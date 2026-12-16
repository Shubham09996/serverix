import { useTheme } from "next-themes";
import { cn } from "~/lib/utils";

interface Props {
	className?: string;
	logoUrl?: string;
	logoLightUrl?: string;
}

export const Logo = ({
	className = "size-14",
	logoUrl,
	logoLightUrl,
}: Props) => {
	const { resolvedTheme } = useTheme();
	const effectiveUrl =
		resolvedTheme === "light" && logoLightUrl ? logoLightUrl : logoUrl;

	if (effectiveUrl) {
		return (
			<img
				src={effectiveUrl}
				alt="Organization Logo"
				className={cn(className, "object-contain rounded-sm")}
			/>
		);
	}

	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 64 64"
			fill="none"
			className={className}
		>
			<rect x="4" y="4" width="56" height="56" rx="14" className="fill-primary" />
			<path
				d="M32 14L47 22.5V39.5L32 48L17 39.5V22.5L32 14Z"
				stroke="currentColor"
				className="text-primary-foreground"
				strokeWidth="3.2"
				strokeLinejoin="round"
			/>
			<path
				d="M32 14V31M32 31L47 22.5M32 31L17 22.5M32 31V48"
				stroke="currentColor"
				className="text-primary-foreground"
				strokeWidth="2.6"
				strokeLinecap="round"
				strokeLinejoin="round"
				opacity="0.9"
			/>
			<circle cx="32" cy="31" r="4" className="fill-primary-foreground" />
		</svg>
	);
};
