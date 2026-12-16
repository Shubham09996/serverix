import { createFileRoute } from "@tanstack/react-router";
import { ServrixLanding } from "~/components/landing/servrix-landing";
import { useWhitelabelingPublic } from "~/utils/hooks/use-whitelabeling";

export const Route = createFileRoute("/")({
	loader: async ({ context }) => {
		const [isCloud, isAdminPresent, session] = await Promise.all([
			context.trpc.settings.isCloud.fetch().catch(() => false),
			context.trpc.settings.isAdminPresent.fetch().catch(() => true),
			context.trpc.user.session.fetch().catch(() => null),
			context.trpc.whitelabeling.getPublic.prefetch().catch(() => null),
		]);
		return {
			isCloud,
			isAdminPresent,
			isAuthenticated: !!session,
		};
	},
	component: LandingRoute,
});

function LandingRoute() {
	const { isCloud, isAdminPresent, isAuthenticated } = Route.useLoaderData();
	const { config: whitelabeling } = useWhitelabelingPublic();
	const appName = whitelabeling?.appName || "Servrix";

	return (
		<ServrixLanding
			appName={appName}
			isCloud={isCloud}
			isAdminPresent={isAdminPresent}
			isAuthenticated={isAuthenticated}
			logoUrl={whitelabeling?.logoUrl || undefined}
			logoLightUrl={whitelabeling?.logoLightUrl || undefined}
		/>
	);
}
