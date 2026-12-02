export type NavBarLink = {
	name: string;
	url: string;
	external?: boolean;
	icon?: string; // 图标名称，或 public 目录下图片的绝对路径（如 /images/nia.jpg）
	children?: NavBarLink[]; // 支持子菜单
	pageKey?: string;
};

export enum NavBarSearchMethod {
	PageFind = 0,
}

export type NavBarSearchConfig = {
	method: NavBarSearchMethod;
};

export type NavBarConfig = {
	links: NavBarLink[];
};
