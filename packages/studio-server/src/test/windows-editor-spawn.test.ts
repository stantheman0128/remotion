import {expect, test} from 'bun:test';
import {
	getEditorBinaryLookup,
	getWindowsCmdEditorSpawnOptions,
} from '../helpers/windows-editor-spawn';

test('Windows editor binary lookup uses where.exe argv (no shell)', () => {
	const lookup = getEditorBinaryLookup('code', 'win32');

	expect(lookup.command).toBe('where.exe');
	expect(lookup.args).toEqual(['code']);
	expect(lookup.options.windowsHide).toBe(true);
});

test('POSIX editor binary lookup uses which argv', () => {
	const lookup = getEditorBinaryLookup('code', 'linux');

	expect(lookup.command).toBe('which');
	expect(lookup.args).toEqual(['code']);
	expect(lookup.options.windowsHide).toBeUndefined();
});

test('Windows cmd.exe editor spawn hides the console flash', () => {
	const options = getWindowsCmdEditorSpawnOptions();

	expect(options.windowsHide).toBe(true);
	expect(options.detached).toBe(true);
	expect(options.stdio).toBe('inherit');
});
