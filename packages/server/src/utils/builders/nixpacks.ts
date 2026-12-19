import path from "node:path";
import { getStaticCommand } from "@dokploy/server/utils/builders/static";
import { nanoid } from "nanoid";
import { quote } from "shell-quote";
import { prepareEnvironmentVariablesForShell } from "../docker/utils";
import { getBuildAppDirectory } from "../filesystem/directory";
import type { ApplicationNested } from ".";

export const getNixpacksCommand = (application: ApplicationNested) => {
	const { env, appName, publishDirectory, cleanCache } = application;

	const buildAppDirectory = getBuildAppDirectory(application);
	const buildContainerId = `${appName}-${nanoid(10)}`;
	const normalizedPublish = publishDirectory
		? path.posix.normalize(publishDirectory.trim()).replace(/\/+$/, "")
		: "";
	const shouldCleanPublishDir =
		Boolean(normalizedPublish) &&
		normalizedPublish !== "." &&
		normalizedPublish !== "/" &&
		!normalizedPublish.startsWith("..") &&
		!path.posix.isAbsolute(normalizedPublish);
	const envVariables = prepareEnvironmentVariablesForShell(
		env,
		application.environment.project.env,
		application.environment.env,
	);

	const args = [
		"build",
		quote([buildAppDirectory]),
		"--name",
		quote([appName]),
	];

	if (cleanCache) {
		args.push("--no-cache");
	}

	for (const envVar of envVariables) {
		args.push("--env", envVar);
	}

	if (publishDirectory) {
		/* No need for any start command, since we'll use nginx later on */
		args.push("--no-error-without-start");
	}
	const cleanPreBuildCommand = shouldCleanPublishDir
		? `rm -rf ${quote([path.join(buildAppDirectory, normalizedPublish)])} ;`
		: "";
	// envVariables are already escaped by prepareEnvironmentVariablesForShell;
	// only quote the path/name arguments here to avoid double-quoting env values.
	const command = `nixpacks ${args.join(" ")}`;
	let bashCommand = `
		if [ ! -d ${quote([buildAppDirectory])} ]; then
			echo ${quote([`Error: app source directory not found: ${buildAppDirectory}`])} ;
			exit 1 ;
		fi
		${cleanPreBuildCommand}
		echo "Starting nixpacks build..." ;
		${command} || {
			echo "❌ Nixpacks build failed" ;
			exit 1;
		}
		echo "✅ Nixpacks build completed." ;
		`;

	/*
		Run the container with the image created by nixpacks,
		and copy the artifacts on the host filesystem.
		Then, remove the container and create a static build.
	 */
	if (publishDirectory) {
		const localPath = path.join(buildAppDirectory, publishDirectory);
		const isDirectory =
			publishDirectory.endsWith("/") || !path.extname(publishDirectory);
		const cleanLocalCommand = shouldCleanPublishDir
			? `rm -rf ${quote([localPath])} ;`
			: "";

		bashCommand += `
	docker create --name ${buildContainerId} ${appName}
	${cleanLocalCommand}
	mkdir -p ${quote([localPath])}
	docker cp ${quote([`${buildContainerId}:/app/${publishDirectory}${isDirectory ? "/." : ""}`])} ${quote([localPath])} || {
		docker rm ${buildContainerId}
		echo ${quote([`❌ Copying ${publishDirectory} to ${localPath} failed`])} ;
		exit 1;
	}
	docker rm ${buildContainerId}
	${getStaticCommand(application)}
				`;
	}

	return bashCommand;
};
