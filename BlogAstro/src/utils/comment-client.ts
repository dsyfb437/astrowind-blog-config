/** 页面切换后新元素会重新连接；未选中的页签不启动评论服务。 */
export function watchCommentActivation(
	host: HTMLElement,
	activate: () => void,
): () => void {
	const panel = host.closest<HTMLElement>("[data-comment-panel]");
	panel?.addEventListener("firefly:comments:activate", activate);
	if (!panel?.hidden) activate();
	return () =>
		panel?.removeEventListener("firefly:comments:activate", activate);
}
