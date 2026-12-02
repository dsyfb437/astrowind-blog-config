import type { CommentConfig, CommentService } from "@/types/commentConfig";

export function resolveCommentServices(
	config: CommentConfig,
): CommentService[] {
	if (config.type === "none") return [];
	return config.secondaryType && config.secondaryType !== config.type
		? [config.type, config.secondaryType]
		: [config.type];
}

export function resolvePageViewService(
	config: CommentConfig,
): string | undefined {
	return resolveCommentServices(config).find(
		(service) =>
			(service === "twikoo" || service === "waline" || service === "artalk") &&
			config[service]?.visitorCount,
	);
}
