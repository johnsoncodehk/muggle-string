import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		// The tests of random edits and of maps longer than a chunk of the encoder take seconds by what they check, and a
		// machine under load takes several times as long: the default of 5 s fails them there with nothing wrong.
		testTimeout: 60_000,
	},
});
