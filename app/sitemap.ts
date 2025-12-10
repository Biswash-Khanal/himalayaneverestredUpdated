import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = "https://www.himalayaneverest.com";

	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: `${baseUrl}/`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 1.0,
		},
		{
			url: `${baseUrl}/english/termsandconditions`,
			lastModified: new Date(),
			changeFrequency: "yearly",
			priority: 0.4,
		},
		{
			url: `${baseUrl}/english/privacypolicy`,
			lastModified: new Date(),
			changeFrequency: "yearly",
			priority: 0.4,
		},
		{
			url: `${baseUrl}/english/accessibilitystatement`,
			lastModified: new Date(),
			changeFrequency: "yearly",
			priority: 0.3,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.6,
		},
	];

	// Current dynamic lodge slugs
	const lodgeSlugs = ["phakding", "tyangboche"];

	const lodgeRoutes: MetadataRoute.Sitemap = lodgeSlugs.flatMap((slug) => [
		{
			url: `${baseUrl}/lodges/${slug}`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/lodges/${slug}/accomodations`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.8,
		},
	]);

	return [...staticRoutes, ...lodgeRoutes];
}
