import {sentryVitePlugin} from '@sentry/vite-plugin';
import {defineConfig} from 'vite';
import reactRefresh from '@vitejs/plugin-react';
import svgrPlugin from 'vite-plugin-svgr';
import envCompatible from 'vite-plugin-env-compatible';
import path from 'path';
import pluginRewriteAll from 'vite-plugin-rewrite-all';
import {terser} from 'rollup-plugin-terser';

// https://vitejs.dev/config/
export default defineConfig(({mode}) => {
	const isProduction = mode === 'production';

	console.log(`Building in ${mode} mode`);

	return {
		appType: 'spa',
		build: {
			outDir: 'build',

			rollupOptions: {
				input: {
					main: path.resolve(__dirname, 'index.html'),
				},
				plugins: [
					mode === 'production' &&
						terser({
							compress: {
								drop_console: true,
							},
							mangle: true,
						}),
				].filter(Boolean),
			},

			sourcemap: false,
		},
		server: {
			port: 3012,
		},
		envPrefix: 'REACT_APP_',
		plugins: [
			reactRefresh(),
			envCompatible(),
			pluginRewriteAll(),
			svgrPlugin({
				svgrOptions: {
					icon: true,
					// ...svgr options (https://react-svgr.com/docs/options/)
				},
			}),
			sentryVitePlugin({
				org: 'afterlib',
				project: 'afterlib-frontend',
			}),
		],
		resolve: {
			alias: {
				'@fuse': path.resolve(__dirname, 'src/@fuse'),
				'@history': path.resolve(__dirname, `src/@history`),
				'@lodash': path.resolve(__dirname, `src/@lodash`),
				'@mock-api': path.resolve(__dirname, `src/@mock-api`),
				'app/auth': path.resolve(__dirname, `src/app/auth/`),
				'app/store': path.resolve(__dirname, `src/app/store`),
				'app/shared-components': path.resolve(__dirname, `src/app/shared-components`),
				'app/configs': path.resolve(__dirname, `src/app/configs`),
				'app/utils': path.resolve(__dirname, `src/app/utils`),
				'app/theme-layouts': path.resolve(__dirname, `src/app/theme-layouts`),
				'app/AppContext': path.resolve(__dirname, `src/app/AppContext`),
				'app/main': path.resolve(__dirname, `src/app/main`),
				'app/popup': path.resolve(__dirname, `src/app/popup`),
			},
		},
	};
});
