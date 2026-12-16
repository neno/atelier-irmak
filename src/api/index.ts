import { navigationQuery } from './graphql/navigation.query';
import { pageCollectionPathsQuery } from './graphql/page-collection-paths.query';
import { pageQuery } from './graphql/page.query';
import { getRugBySlugQuery } from './graphql/rug-by-slug.query';
import {
  INavigationItem,
  IPageCollectionPaths,
  IRugCollectionPaths,
  IRug,
  PageContentType,
  IPageMetadata,
  IPageCollectionSitemapData, IRugCollectionSitemapData, IEntry
} from '@/schema/types';
import { rugCollectionPathsQuery } from './graphql/rug-collection-paths.query';
import {pageCollectionSitemapDataQuery} from "@/api/graphql/page-collection-sitemap-data.query";
import {rugCollectionSitemapDataQuery} from "@/api/graphql/rug-collection-sitemap-data.query";
import {entryByIdQuery} from "@/api/graphql/entry.query";

const headers = (preview: boolean) => ({
  Authorization: `Bearer ${preview ? process.env.CONTENTFUL_PREVIEW_API_KEY : process.env.CONTENTFUL_API_KEY}`,
  'Content-Type': 'application/json',
});

// Seconds until a cached response is refreshed in the background
const REVALIDATE = 3600;

async function fetchData<T>(query: string, preview = false) {
  try {
    const url =
      'https://graphql.contentful.com/content/v1/spaces/52k427pz1yee/environments/master';
    const result = await fetch(url, {
      method: 'POST',
      headers: headers(preview),
      body: JSON.stringify({ query }),
      ...(preview
        ? { cache: 'no-store' as const }
        : { next: { revalidate: REVALIDATE } }),
    });

    if (!result.ok) {
      throw new Error(`Contentful responded with status ${result.status}`);
    }

    const { data, errors } = await result.json();
    if (!data) {
      throw new Error(`Contentful returned no data: ${JSON.stringify(errors)}`);
    }
    return data;
  } catch (error) {
    console.error(error);
    // Rethrow, otherwise a failed request would be cached as an empty page or a
    // 404. When a revalidation throws, the last good page stays online.
    throw error;
  }
}


export async function getRugBySlug(
  slug: string,
  preview: boolean,
): Promise<IRug | undefined> {
  const query = getRugBySlugQuery(slug, preview);
  const {
    rugCollection: { items },
  } = await fetchData(query, preview);

  return items[0];
}

export async function fetchPageCollectionSitemapData(): Promise<IPageCollectionSitemapData> {
  return await fetchData(pageCollectionSitemapDataQuery);
}

export async function fetchRugCollectionPaths(): Promise<IRugCollectionPaths> {
  return await fetchData(rugCollectionPathsQuery);
}

export async function fetchPageCollectionPaths(): Promise<IPageCollectionPaths> {
  return await fetchData(pageCollectionPathsQuery);
}

export async function fetchRugCollectionSitemapData(): Promise<IRugCollectionSitemapData> {
  return await fetchData(rugCollectionSitemapDataQuery);
}

export async function fetchPageContentItemsBySlug(slug: string): Promise<PageContentType[] | undefined> {
  const data = await fetchData(pageQuery(slug));
  return data.pageCollection?.items?.[0]?.contentContainerCollection.items ?? undefined;
}

export async function fetchPageMetadataBySlug(slug: string): Promise<IPageMetadata | undefined> {
  const data = await fetchData(pageQuery(slug));

  if (!data.pageCollection?.items?.[0]) return undefined;

  const { metadata, title } = data.pageCollection?.items?.[0];
  return {title, ...metadata};
}

export async function fetchNavigationItems(): Promise<INavigationItem[] | undefined> {
  const data = await fetchData<INavigationItem[]>(navigationQuery);
  const { items } = data.navigationCollection?.items[0].navigationItemsCollection;
  return items;
}

export async function fetchEntryById(id: string, preview: boolean) : Promise<IEntry | undefined> {
  try {
    const query = entryByIdQuery(id, preview)
    const data = await fetchData(query, preview);
    const { items } = data.entryCollection;
    return items[0];
  } catch (error) {
    console.error(error)
  }
}
