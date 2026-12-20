// Scheduled rebuild: the site's GitHub contribution graph is fetched at build
// time, so a daily build keeps it fresh. This Worker only runs on the cron
// trigger in wrangler.jsonc; static assets are served without invoking it.
export default {
	async scheduled(_controller, env) {
		const res = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
		if (!res.ok) {
			throw new Error(`Deploy hook failed: ${res.status} ${await res.text()}`);
		}
	},
};
