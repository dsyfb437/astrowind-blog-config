import { commentConfig } from '@/config/commentConfig';
export { licenseConfig as license } from '@/config/licenseConfig';
export { getApiUrlList as coverSources } from '@/utils/image-utils';
export const commentsEnabled = commentConfig.type !== 'none';

export const includeProtectedPosts = true;
