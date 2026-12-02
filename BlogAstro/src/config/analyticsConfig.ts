import type { AnalyticsConfig } from "../types/analyticsConfig";

// 填入自己的 Umami 网站 ID、脚本地址和正式域名后启用。
export const analyticsConfig: AnalyticsConfig = {
	umamiAnalytics: {
		websiteId: "",
		scriptUrl: "",
		domains: ["example.org", "www.example.org"],
		trackOutboundLinks: true,
		collectWebVitals: false,
		replays: { enabled: false },
	},
};
