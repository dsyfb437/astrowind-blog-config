// 本站配置里与 AstroWind 页面相关的字段。公开示例使用通用图标，番组账号留空。
const pages = {
    friends: true,
    guestbook: true,
    dynamic: true,
    projects: true,
    gallery: true,
    booknav: true,
    bilibili: false,
    bangumi: true,
    vndb: false,
    mal: false,
    sponsor: true,
};

export const siteConfig = {
    title: "azusaaa",
    site_url: "https://azusaaa.com",
    lang: "zh_CN",
    timezone: "Asia/Shanghai",
    pages,
    navbar: {
        logo: { type: "icon", value: "tabler:book", alt: "博客" },
        title: "azusaaa",
        widthFull: false,
        menuAlign: "center",
        followTheme: false,
        navbarMode: "dynamic",
    },
    bangumi: {
        userId: "",
        mode: "dynamic",
        apiUrl: "https://bgmapi.anibt.net",
        subjectBaseUrl: "https://bgm.tv/subject/",
        categoryOrder: ["anime"],
        categories: {
            book: false,
            anime: true,
            music: false,
            game: false,
            real: false,
        },
        nsfw: "hide",
    },
    imageOptimization: {
        formats: "webp",
        quality: 85,
        noReferrerDomains: [
            "*.hdslb.com",
            "*.bilibili.com",
            "*.myanimelist.net",
            "*.vndb.org",
        ],
    },
    feed: { contentMode: "full" },
};
