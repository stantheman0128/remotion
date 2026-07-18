import type {SpawnOptions} from 'node:child_process';

export const getEditorBinaryLookup = (
	editorCommand: string,
	platform: NodeJS.Platform,
): {
	command: string;
	args: string[];
	options: {windowsHide?: true; timeout: number};
} => {
	if (platform === 'win32') {
		return {
			command: 'where.exe',
			args: [editorCommand],
			options: {windowsHide: true, timeout: 10_000},
		};
	}

	return {
		command: 'which',
		args: [editorCommand],
		options: {timeout: 10_000},
	};
};

export const getWindowsCmdEditorSpawnOptions = (): SpawnOptions => {
	return {
		stdio: 'inherit',
		detached: true,
		// Hide the intermediate cmd.exe console; GUI editors still open normally.
		windowsHide: true,
	};
};
