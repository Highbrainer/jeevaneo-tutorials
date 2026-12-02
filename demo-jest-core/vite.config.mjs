import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		lib: {
			entry: 'src/module.js',
			name: 'demo',
			formats: ['es', 'umd'],
			fileName: (format) => format === 'es' ? 'module.js' : 'module.umd.cjs'
		}
	}
});
