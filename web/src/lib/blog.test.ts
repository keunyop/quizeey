import { describe, expect, it } from 'vitest';
import { californiaDisclosurePost, irelandSpsvGuidePost, visibleBlogPosts, pairedBlogGuides, blogMetadata, blogPost, blogPostPath, blogPosts, sqldUnionPost, findBlogPost, blogSitemap, blogStructuredData, printingPost, ccnaPost, sqldHavingPost, sqldLeftJoinPost, cookingInfectionPost, ccnaTroubleshootingPost } from './blog';
import { publicSitemap } from './seo';
import { californiaHazardPost, ccnaRoutingPost, foodsafeCoolingPost, koreanEggsPost, networkPlusDnsPost, westernSaucesPost } from './blog';

describe('blog search publishing', () => {
  it('keeps every article identity, language and editorial dates distinct', () => {
    expect(new Set(blogPosts.map(post => post.path)).size).toBe(blogPosts.length);
    for (const post of blogPosts) {
      const url = 'https://quizeey.com' + post.path;
      const paired = pairedBlogGuides(post.slug);
      const ireland = post === irelandSpsvGuidePost;
      const languages = paired ? { en: 'https://quizeey.com' + paired.en.path, ko: 'https://quizeey.com' + paired.ko.path }
        : ireland ? { 'en-IE': url } : undefined;
      expect(blogMetadata('https://quizeey.com', true, post).alternates).toEqual(languages ? { canonical: url, languages } : { canonical: url });
      expect(blogSitemap('https://quizeey.com').find(entry => entry.url === url)?.alternates?.languages).toEqual(languages);
      expect(blogStructuredData('https://quizeey.com', post)['@graph'][0]).toMatchObject({ url, datePublished: post.date, dateModified: post.modified, inLanguage: ireland ? 'en-IE' : post.locale === 'en' ? 'en' : 'ko-KR' });
      expect(findBlogPost(post.slug, post.locale)).toBe(post);
      const otherLocale = post.locale === 'en' ? 'ko' : 'en';
      expect(findBlogPost(post.slug, otherLocale)).toBe(paired?.[otherLocale]);
    }
  });
  it('publishes canonical Korean articles without advertising missing translations', () => {
    const origin = 'https://quizeey.com';
    const metadata = blogMetadata(origin, true, blogPost);
    expect(metadata.alternates).toEqual({ canonical: origin + blogPostPath });
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(publicSitemap(origin)).toEqual(expect.arrayContaining(blogSitemap(origin)));
    for (const post of blogPosts) expect(blogSitemap(origin)).toContainEqual(expect.objectContaining({ url: origin + post.path, lastModified: post.modified }));
    expect(visibleBlogPosts('ko')).toContain(californiaDisclosurePost);
    expect(sqldLeftJoinPost).toMatchObject({ date: '2026-11-17', modified: '2026-12-30' });
    expect(sqldUnionPost).toMatchObject({ date: '2026-11-21', modified: '2027-01-01' });
    expect(sqldHavingPost).toMatchObject({ date: '2026-11-16', modified: '2027-01-02' });
    expect(blogSitemap(origin).find(entry => entry.url === origin + '/blog')?.lastModified).toBe(sqldHavingPost.modified);
    expect(visibleBlogPosts('ko').slice(0, 2)).toEqual([koreanEggsPost, westernSaucesPost]);
    expect(visibleBlogPosts('en')).not.toContain(koreanEggsPost);
    expect(koreanEggsPost).toMatchObject({ date: '2027-01-01', modified: '2027-01-01', practicePath: '/craftsman-cook-korean-food?verNbr=202611' });
    expect(visibleBlogPosts('en')).not.toContain(westernSaucesPost);
    expect(westernSaucesPost.practicePath).toBe('/craftsman-cook-western-food?verNbr=202611');
    expect(blogSitemap(origin).find(entry => entry.url === origin + '/en/blog')?.lastModified).toBe(californiaHazardPost.modified);
    expect(visibleBlogPosts('en')[0]).toBe(californiaHazardPost);
    expect(visibleBlogPosts('ko')).not.toContain(californiaHazardPost);
    expect(visibleBlogPosts('en')).toContain(foodsafeCoolingPost);
    expect(visibleBlogPosts('ko')).not.toContain(foodsafeCoolingPost);
    expect(visibleBlogPosts('en')).toContain(networkPlusDnsPost);
    expect(visibleBlogPosts('ko')).not.toContain(networkPlusDnsPost);
    expect(visibleBlogPosts('en')).toContain(ccnaRoutingPost);
    expect(visibleBlogPosts('ko')).not.toContain(ccnaRoutingPost);
    expect(visibleBlogPosts('ko')).not.toContain(irelandSpsvGuidePost);
    expect(visibleBlogPosts('en')).toContain(irelandSpsvGuidePost);
    expect(findBlogPost(printingPost.slug, 'ko')).toBe(printingPost);
    expect(findBlogPost(printingPost.slug, 'en')).toBeUndefined();
    expect(findBlogPost(ccnaPost.slug, 'ko')).toBe(ccnaPost);
    expect(findBlogPost(ccnaPost.slug, 'en')).toBeUndefined();
    expect(ccnaPost.practicePath).toBe('/ccna-200-301?verNbr=202610');
    expect(ccnaTroubleshootingPost.practicePath).toBe('/ccna-200-301?verNbr=202611');
    expect(sqldHavingPost.practicePath).toBe('/sqlp-developer?verNbr=202611');
    expect(sqldLeftJoinPost.practicePath).toBe('/sqlp-developer?verNbr=202611');
    expect(cookingInfectionPost.practicePath).toBe('/craftsman-cook-korean-food?verNbr=202610');
    const data = blogStructuredData(origin, blogPost)['@graph'];
    expect(data[0]).toMatchObject({ '@type': 'BlogPosting', headline: blogPost.title, inLanguage: 'ko-KR', mainEntityOfPage: origin + blogPostPath });
    expect(data[1]).toMatchObject({ itemListElement: [expect.anything(), expect.anything(), { '@type': 'ListItem', position: 3, name: blogPost.title, item: origin + blogPostPath }] });
  });
  it('publishes both California disclosure articles with US previews and separate canonical URLs', () => {
    for (const post of [californiaHazardPost, californiaDisclosurePost]) {
      const url = 'https://quizeey.com' + post.path;
      expect(blogMetadata('https://quizeey.com', true, post)).toMatchObject({
        alternates: { canonical: url }, robots: { index: true, follow: true },
        openGraph: { locale: 'en_US', type: 'article', url, title: post.title },
      });
    }
    expect(californiaHazardPost.practicePath).not.toBe(californiaDisclosurePost.practicePath);
  });
  it('publishes the 3D printer article with complete production search metadata', () => {
    const origin = 'https://quizeey.com';
    const metadata = blogMetadata(origin, true, printingPost);
    expect(blogPosts).toContain(printingPost);
    expect(metadata).toMatchObject({
      title: { absolute: `${printingPost.title} | Quizeey` },
      description: printingPost.description,
      robots: { index: true, follow: true },
      alternates: { canonical: origin + printingPost.path },
      openGraph: {
        type: 'article',
        url: origin + printingPost.path,
        publishedTime: printingPost.date,
        modifiedTime: printingPost.modified,
      },
    });
    expect(blogStructuredData(origin, printingPost)['@graph']).toEqual(expect.arrayContaining([
      expect.objectContaining({
        '@type': 'BlogPosting',
        headline: printingPost.title,
        description: printingPost.description,
        datePublished: '2026-11-05',
        dateModified: '2026-11-05',
        mainEntityOfPage: origin + printingPost.path,
        inLanguage: 'ko-KR',
      }),
    ]));
  });
  it('keeps local and protected builds out of search', () => {
    for (const article of [undefined, blogPost]) {
      const metadata = blogMetadata('https://quizeey.com', false, article);
      expect(metadata.robots).toEqual({ index: false, follow: false });
      expect(metadata.alternates).toBeUndefined();
    }
  });
});
