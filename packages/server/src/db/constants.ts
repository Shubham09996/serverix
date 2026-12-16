import fs from "node:fs";

export const {
	DATABASE_URL,
	POSTGRES_PASSWORD_FILE,
	POSTGRES_PASSWORD,
	POSTGRES_USER = "serverix",
	POSTGRES_DB = "serverix",
	POSTGRES_HOST = "dokploy-postgres",
	POSTGRES_PORT = "5432",
} = process.env;

export function readSecret(path: string): string {
	try {
		return fs.readFileSync(path, "utf8").trim();
	} catch {
		throw new Error(`Cannot read secret at ${path}`);
	}
}

export let dbUrl: string;
if (DATABASE_URL) {
	dbUrl = DATABASE_URL;
} else if (POSTGRES_PASSWORD_FILE) {
	const password = readSecret(POSTGRES_PASSWORD_FILE);
	dbUrl = `postgres://${POSTGRES_USER}:${encodeURIComponent(
		password,
	)}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;
} else if (POSTGRES_PASSWORD) {
	dbUrl = `postgres://${POSTGRES_USER}:${encodeURIComponent(
		POSTGRES_PASSWORD,
	)}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;
} else {
	if (process.env.NODE_ENV !== "test") {
		console.warn(
			"DATABASE_URL, POSTGRES_PASSWORD_FILE, or POSTGRES_PASSWORD is not set; using local fallback for development/build.",
		);
	}
	const host =
		process.env.NODE_ENV === "production" ? POSTGRES_HOST : "localhost";
	dbUrl = `postgres://${POSTGRES_USER}:serverix_dev_password@${host}:${POSTGRES_PORT}/${POSTGRES_DB}`;
}
