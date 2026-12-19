export const SITE_TITLE = 'Daiji256';
export const SITE_DESCRIPTION = 'AndroidとTeXとそれ以外';
export const TITLE_SEPARATOR = ' | ';
export const TAG_PREFIX = '#';
export const PLATFORM_PREFIX = '@';
export const POSTS_TITLE = '投稿';
export const POSTS_DESCRIPTION = 'Daiji256の投稿一覧';
export const ACTIVITIES_TITLE = '活動';
export const ACTIVITIES_DESCRIPTION = 'Daiji256の活動一覧';
export const TAGS_TITLE = 'タグ';
export const TAGS_DESCRIPTION = 'Daiji256のタグ一覧';
export const PRIVACY_POLICY_TITLE = 'プライバシーポリシー';
export const CONTACT_TITLE = 'お問い合わせ';
const CURRENT_YEAR = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
}).format(new Date());
export const COPYRIGHT = `Copyright ${CURRENT_YEAR} Daiji256`;
export const PUBLISHED_DATE_LABEL = '公開';
export const UPDATED_DATE_LABEL = '更新';
export const FOOTNOTE_LABEL = '脚注';
export const FOOTNOTE_BACK_LABEL = 'に戻る';
export const MAIN_NAV_LABEL = 'メインナビゲーション';
export const PAGINATION_LABEL = 'ページネーション';
export const formatPageLabel = (page: number) => `${page}ページ目`;
export const formatPageSuffix = (page: number) =>
  page > 1 ? `（${page}ページ目）` : '';
export const formatTagDescription = (tagName: string) =>
  `タグ「${tagName}」の投稿・活動一覧`;
export const PAGE_SIZE = 10;
export const PICKUP_TITLE = 'ピックアップ';
export const PICKUP_POSTS = [
  'pokemon-ai-reg-md',
  'lualatex-susume',
  'design-system-colors',
  'rehype-mathml',
];
export const LINKS_TITLE = 'リンク';
export const LINKS = [
  { name: 'GitHub', url: 'https://github.com/Daiji256' },
  { name: 'Qiita', url: 'https://qiita.com/Daiji256' },
  { name: 'Bluesky', url: 'https://bsky.app/profile/daiji256.bsky.social' },
  { name: 'X (Twitter)', url: 'https://x.com/Daiji256' },
  { name: 'mixi2', url: 'https://mixi.social/@daiji256' },
];
export const HTTP_404_NOT_FOUND_TITLE = '404 Not Found';
export const HTTP_404_NOT_FOUND_DESCRIPTION =
  'お探しのページは見つかりませんでした';
export const HTTP_404_NOT_FOUND_TO_TOP = 'トップページへ';
export const SITE_URL = 'https://daiji256.github.io/';
export const FONT_BASE_URL =
  'https://cdn.jsdelivr.net/gh/daiji256/daiji-blog-fonts@8d67baed3ded80750c538d9e1e4b5c814d55299a/fonts';
export const CONTACT_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfTIbjKvr5QbhmYB2Se21tqQ_GvqH0qNzV19ysjZnokPx5Jeg/viewform?usp=sf_link';
