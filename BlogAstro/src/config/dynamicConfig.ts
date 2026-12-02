import type { DynamicConfig } from "../types/dynamicConfig";

export const dynamicConfig: DynamicConfig = {
	title: "",
	description: "",
	profileUrl: "/about/",
	showComment: true,
	itemsPerPage: 20,
	apiUrl: "/api/dynamic.json",
	// 本站使用 Memos。在自己的实例上填写 apiUrl 和用户资源名后开启。
	memos: {
		enable: false,
		apiUrl: "",
		parent: "",
	},
};
