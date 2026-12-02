import type { CommentConfig } from "../types/commentConfig";

// 本站平时以 Twikoo 为主、Giscus 为第二页签。接入自己的实例后，把 type 改成 "twikoo"。
export const commentConfig: CommentConfig = {
	type: "none",
	secondaryType: "giscus",
	twikoo: {
		envId: "",
		lang: "zh-CN",
		visitorCount: true,
		jsUrl: "https://cdn.jsdelivr.net/npm/twikoo@2.0.17/dist/twikoo.nocss.js",
		styleUrl: "https://cdn.jsdelivr.net/npm/twikoo@2.0.17/dist/twikoo.css",
		cssUrl: "/assets/css/twikoo-custom.css",
	},
	giscus: {
		repo: "",
		repoId: "",
		category: "General",
		categoryId: "",
		mapping: "pathname",
		strict: "0",
		reactionsEnabled: "1",
		emitMetadata: "1",
		inputPosition: "top",
		lang: "zh-CN",
		loading: "lazy",
	},
};
