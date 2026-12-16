export type HubSpotDeletionResult =
	| "deleted"
	| "not_found"
	| "skipped"
	| "failed";

interface SignUpFormData {
	firstName?: string;
	lastName?: string;
	email?: string;
}

export function getHubSpotUTK(_cookieHeader?: string): string | null {
	return null;
}

export function formatContactDataForHubSpot(
	contactData: SignUpFormData,
	_hutk?: string | null,
) {
	return {
		fields: [
			{ objectTypeId: "0-1", name: "firstname", value: contactData.firstName || "" },
			{ objectTypeId: "0-1", name: "lastname", value: contactData.lastName || "" },
			{ objectTypeId: "0-1", name: "email", value: contactData.email || "" },
		],
		context: {
			pageUri: "/register",
			pageName: "Sign Up",
		},
	};
}

export async function submitToHubSpot(
	_contactData: SignUpFormData,
	_hutk?: string | null,
): Promise<boolean> {
	return false;
}

export async function deleteHubSpotContactByEmail(
	_email: string,
	_accessToken?: string,
): Promise<HubSpotDeletionResult> {
	return "skipped";
}
