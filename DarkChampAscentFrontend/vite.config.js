// vite.config.js

// A new id for every build. The bundle gets it as __APP_VERSION__ and the same
// value is written to version.json, which the running app polls to notice a deploy.
const appVersion = Date.now().toString(36)

const versionFile = {
    name: 'version-file',
    apply: 'build',
    // styles.css is served from public/ without a hash in its name:
    // tag it with the version so a refresh can't keep the old file from the cache
    transformIndexHtml: (html) =>
        html.replace(/href="(\/?styles\.css)"/, `href="$1?v=${appVersion}"`),
    generateBundle() {
        this.emitFile({
            type: 'asset',
            fileName: 'version.json',
            source: JSON.stringify({ version: appVersion })
        })
    }
}

export default {
    plugins: [versionFile],
    define: {
        global: 'globalThis',   // fixes Defly's CommonJS dep
        __APP_VERSION__: JSON.stringify(appVersion)
    }
}