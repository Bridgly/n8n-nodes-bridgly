// Generated file. Do not edit.
export type CatalogLeafField =
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'string'; input: 'text' | 'date' | 'datetime' }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'number'; integer: boolean }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'boolean' }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'enum'; options: string[] }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'stringArray' };

export type CatalogField =
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'string'; input: 'text' | 'date' | 'datetime' }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'number'; integer: boolean }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'boolean' }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'enum'; options: string[] }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'stringArray' }
	| { name: string; description: string | null; required: boolean; defaultLabel: string | null; type: 'object'; fields: CatalogLeafField[] };

export type CatalogEndpoint = { id: string; platform: string; title: string; description: string; method: 'GET' | 'POST'; path: string; fields: CatalogField[] };

export const endpoints: CatalogEndpoint[] = [
	{
		"id": "linkedin_get_company_from_url",
		"platform": "LinkedIn",
		"title": "Fetch a LinkedIn company by company slug",
		"description": "Get a LinkedIn company page from the slug in its URL, e.g. \"openai\". Returns the name, tagline, description, industry, employee count, headquarters and other locations, website, follower count, specialties, funding details and similar companies. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-company-from-url",
		"fields": [
			{
				"name": "universalName",
				"description": "The company's LinkedIn universal name — the slug in linkedin.com/company/<universalName> — or the company, school or showcase page link itself, e.g. \"openai\" or \"https://www.linkedin.com/company/openai\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_from_url",
		"platform": "LinkedIn",
		"title": "Fetch a LinkedIn profile by profile slug",
		"description": "Get a LinkedIn profile from the slug in its URL, e.g. \"williamhgates\". Returns the name, headline, location, about section, full work history, education, skills, certifications, languages, projects and more. Costs 2 credits per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-from-url",
		"fields": [
			{
				"name": "memberIdentity",
				"description": "The member's public identity — the slug in linkedin.com/in/<memberIdentity> — or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_full_profile",
		"platform": "LinkedIn",
		"title": "Fetch a full LinkedIn profile with every section",
		"description": "Get a whole LinkedIn profile from the slug in its URL, e.g. \"reidhoffman\": everything /linkedin/get-profile-from-url returns, with the rest of the experience, education, skills, certifications, volunteering, publications and honors filled in, plus follower and connection counts, verification status, contact info and websites. Add-ons fetch the rest on request: each job's workplace type, Featured items, recommendations received and given, the join date and verifications, and followed interests. Costs 5 credits per request, plus 1 credit for each add-on.",
		"method": "POST",
		"path": "/linkedin/get-full-profile",
		"fields": [
			{
				"name": "memberIdentity",
				"description": "The member's public identity — the slug in linkedin.com/in/<memberIdentity> — or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "addOns",
				"description": "Extra parts of the profile to fetch, each costing a fifth of the request's price. `workplaceTypes` fills in each job's workplace type. `featured` fills in the member's Featured section items. `recommendationsReceived` and `recommendationsGiven` fill in the recommendations. `aboutThisProfile` fills in the join date and verifications. `interestCompanies`, `interestGroups`, `interestNewsletters`, `interestSchools` and `interestTopVoices` fill in the matching list of `interests`. E.g. [\"featured\", \"recommendationsReceived\", \"aboutThisProfile\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_contact_info",
		"platform": "LinkedIn",
		"title": "Fetch a LinkedIn profile's contact info",
		"description": "Get the websites, public email address, phone numbers, X/Twitter handles, instant messengers, address and birthday listed in a LinkedIn member's Contact Info. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-contact-info",
		"fields": [
			{
				"name": "memberIdentity",
				"description": "The member's public identity — the slug in linkedin.com/in/<memberIdentity> — or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_about",
		"platform": "LinkedIn",
		"title": "Fetch a LinkedIn member's join date and verifications",
		"description": "Get the \"About this member\" details for a LinkedIn profile: when the member joined LinkedIn, how recently their contact info and profile photo were updated, and their identity, workplace and education verifications. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-about",
		"fields": [
			{
				"name": "memberIdentity",
				"description": "The member's public identity — the slug in linkedin.com/in/<memberIdentity> — or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_featured",
		"platform": "LinkedIn",
		"title": "List the Featured items of a LinkedIn profile",
		"description": "List the posts, articles, newsletters, external links and media pinned in a LinkedIn member's Featured section, with text, URLs, preview images and post engagement counts. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-featured",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_job",
		"platform": "LinkedIn",
		"title": "Fetch a LinkedIn job posting by URL",
		"description": "Get a LinkedIn job posting from its URL. Returns the title, full description, company, location, remote option, experience level, employment type, application link, posting and expiry dates, and applicant and view counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-job",
		"fields": [
			{
				"name": "jobUrl",
				"description": "The LinkedIn job posting URL, or its numeric job id, e.g. \"https://www.linkedin.com/jobs/view/4417164255/\" or \"4417164255\". A jobs search link with a job open (`?currentJobId=<id>`) works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_posts_from_company",
		"platform": "LinkedIn",
		"title": "List posts published by a LinkedIn company",
		"description": "List the posts a LinkedIn company page has published, newest first. Each post includes the text, images, shared links, publish date and reaction, comment and share counts. Page through older posts with `start`. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-posts/from-company",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "universalName",
				"description": "The company universal name, or the company, school or showcase page link itself, e.g. \"openai\" or \"https://www.linkedin.com/company/openai\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_posts_from_profile",
		"platform": "LinkedIn",
		"title": "List posts published by a LinkedIn profile",
		"description": "List the posts and reposts a LinkedIn member has published, newest first, going back through their full history. Each post includes the text, images, shared links, publish date and reaction, comment and share counts. Page through older posts with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-posts/from-profile",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_post_detail",
		"platform": "LinkedIn",
		"title": "Fetch a single LinkedIn post by URN",
		"description": "Get a single LinkedIn post by its activity URN. Returns the post text, author, publish date, images, any shared article, event or job, reaction, comment and share counts, and its comments. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-post-detail",
		"fields": [
			{
				"name": "activityUrn",
				"description": "The post/update to fetch — a `urn:li:activity:<id>` or the post link, e.g. \"urn:li:activity:7300000000000000000\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_activity_comments",
		"platform": "LinkedIn",
		"title": "Fetch the comment thread on a LinkedIn post",
		"description": "Get the comments on a LinkedIn post by its activity URN. Each comment includes the text, author, time posted and like and reply counts. Page through the rest with `start`. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-activity-comments",
		"fields": [
			{
				"name": "start",
				"description": "Number of top-level comments to skip (those with a null `parentCommentId`). Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "activityUrn",
				"description": "The activity to fetch comments for — a `urn:li:activity:<id>` or the post link, e.g. \"urn:li:activity:7300000000000000000\" or \"https://www.linkedin.com/feed/update/urn:li:activity:7300000000000000000/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of top-level comments to return (1–100), each followed by the replies LinkedIn shows beneath it. Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "sortOrder",
				"description": "Comment ordering: \"relevance\" for LinkedIn's \"Most relevant\" ranking (default), \"recent\" for newest first.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"recent"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_comments",
		"platform": "LinkedIn",
		"title": "List comments made by a LinkedIn profile",
		"description": "List the comments a LinkedIn member has written on posts across LinkedIn. Each comment includes the text, time posted, a link to it and the post it was left on. Page through older comments with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_reactions",
		"platform": "LinkedIn",
		"title": "List posts a LinkedIn member reacted to",
		"description": "List the posts a LinkedIn member has liked or reacted to, newest first. Each item includes the reaction type, the post's text and author, and its like, comment and share counts. Page through older reactions with the `cursor` from the previous response's `nextCursor`. Costs 0.5 credits per result returned, with a minimum of 0.5 credits per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-reactions",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_experience",
		"platform": "LinkedIn",
		"title": "List the work experience of a LinkedIn profile",
		"description": "List every position on a LinkedIn member's profile, including roles the full profile leaves out. Each position includes the title, company with its link and logo, employment type, location, dates and description. Every position comes back in one call. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-experience",
		"fields": [
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_education",
		"platform": "LinkedIn",
		"title": "List the education of a LinkedIn profile",
		"description": "List every education entry on a LinkedIn member's profile. Each entry includes the school with its link and logo, degree, field of study, dates, grade, activities and description. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-education",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_skills",
		"platform": "LinkedIn",
		"title": "List the skills of a LinkedIn profile",
		"description": "List every skill on a LinkedIn member's profile, in the order the profile shows them, with how many members endorsed each and its skill URN. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-skills",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_skill_endorsers",
		"platform": "LinkedIn",
		"title": "List who endorsed a skill on a LinkedIn profile",
		"description": "List the members who endorsed a given skill on a LinkedIn profile, each with their profile ID, URN, public handle, profile link, name, headline and photo, plus the total endorsement count. Pass the `skillUrn` from `/linkedin/get-profile-skills` or a LinkedIn skill endorsers URL. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-skill-endorsers",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "skillUrn",
				"description": "Skill URN from /linkedin/get-profile-skills (e.g. \"urn:li:fsd_skill:(ACoAADXIAsQBqZb66hmZzENrArZnlBzdCCpq52E,51028353)\") or a LinkedIn skill endorsers URL (e.g. \"https://www.linkedin.com/in/deepaksangle/details/skills/urn:li:fsd_skill:(ACoAADXIAsQBqZb66hmZzENrArZnlBzdCCpq52E,51028353)/endorsers/\").",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_certifications",
		"platform": "LinkedIn",
		"title": "List the certifications of a LinkedIn profile",
		"description": "List every license and certification on a LinkedIn member's profile, with the issuing organization, issue and expiry dates, credential ID and credential link. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-certifications",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_publications",
		"platform": "LinkedIn",
		"title": "List the publications of a LinkedIn profile",
		"description": "List every publication on a LinkedIn member's profile, with the publisher, publication date, description and link. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-publications",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_volunteering",
		"platform": "LinkedIn",
		"title": "List the volunteer experience of a LinkedIn profile",
		"description": "List every volunteer role on a LinkedIn member's profile, with the organization, cause, dates and description. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-volunteering",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_honors",
		"platform": "LinkedIn",
		"title": "List the honors and awards of a LinkedIn profile",
		"description": "List every honor and award on a LinkedIn member's profile, with the issuer, issue date and description. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-honors",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_recommendations",
		"platform": "LinkedIn",
		"title": "List the recommendations a LinkedIn profile received or gave",
		"description": "List the recommendations a LinkedIn member received or gave, newest first, with the other member's name, headline and profile link, the text, the date and how the two know each other. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-recommendations",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "type",
				"description": "Which recommendations to list: \"received\" (written about the member) or \"given\" (written by the member). Defaults to \"received\".",
				"required": false,
				"defaultLabel": "received",
				"type": "enum",
				"options": [
					"received",
					"given"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_interests_top_voices",
		"platform": "LinkedIn",
		"title": "List the Top Voices a LinkedIn profile follows",
		"description": "List the Top Voices from the interests section of a LinkedIn member's profile, each with their name, headline, profile link, photo and follower count. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-interests/top-voices",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_interests_companies",
		"platform": "LinkedIn",
		"title": "List the companies a LinkedIn profile follows",
		"description": "List the companies from the interests section of a LinkedIn member's profile, each with its name, page link, logo and follower count. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-interests/companies",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_interests_groups",
		"platform": "LinkedIn",
		"title": "List the groups of a LinkedIn profile",
		"description": "List the groups from the interests section of a LinkedIn member's profile, each with its name, link, logo and member count. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-interests/groups",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_interests_newsletters",
		"platform": "LinkedIn",
		"title": "List the newsletters a LinkedIn profile subscribes to",
		"description": "List the newsletters from the interests section of a LinkedIn member's profile, each with its title, description, how often it is published, link, cover image and publisher. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-interests/newsletters",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_profile_interests_schools",
		"platform": "LinkedIn",
		"title": "List the schools a LinkedIn profile follows",
		"description": "List the schools from the interests section of a LinkedIn member's profile, each with its name, page link, logo and follower count. Page on with the `nextStart` from the previous response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/get-profile-interests/schools",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "publicId",
				"description": "The member public identity, or the profile link itself, e.g. \"williamhgates\" or \"https://www.linkedin.com/in/williamhgates\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_get_post_reactions",
		"platform": "LinkedIn",
		"title": "List the members who reacted to a LinkedIn post",
		"description": "List the members who reacted to a LinkedIn post, with each person's name, headline, profile link, profile picture and the reaction they chose. Page through the rest with `start`. Costs 0.5 credits per result returned, with a minimum of 0.5 credits per request.",
		"method": "POST",
		"path": "/linkedin/get-post-reactions",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "activityUrn",
				"description": "The post/update to fetch reactions for — a `urn:li:activity:<id>` or the post link, e.g. \"urn:li:activity:7300000000000000000\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_all",
		"platform": "LinkedIn",
		"title": "Global LinkedIn search",
		"description": "Search all of LinkedIn by keyword in one call and get matching people, companies, jobs, posts, groups and more, along with the total number of matches. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/all",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_companies",
		"platform": "LinkedIn",
		"title": "Search LinkedIn companies",
		"description": "Find LinkedIn companies by keyword and/or filters (headquarters location IDs, industry IDs, headcount sizes and active hiring). Each result includes the company name, industry, location, follower count, description, logo and page link. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/companies",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn companies for, e.g. \"fintech\", \"software\". Optional when at least one filter is provided.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "locationIds",
				"description": "Only return companies with a location in these geo IDs (from `/linkedin/sales-navigator/search/filters` with `type: \"region\"`, e.g. [\"102277331\"]).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "industries",
				"description": "Filter by industry, e.g. [\"software-development\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companySizes",
				"description": "Filter by company headcount brackets, e.g. [\"51-200\", \"201-500\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "hasJobs",
				"description": "When true, only return companies actively hiring on LinkedIn.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_courses",
		"platform": "LinkedIn",
		"title": "Search LinkedIn courses",
		"description": "Find LinkedIn Learning courses by keyword. Each result includes the course title, author, format, duration, release date and thumbnail. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/courses",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_events",
		"platform": "LinkedIn",
		"title": "Search LinkedIn events",
		"description": "Find LinkedIn events by keyword. Each result includes the event name, date, location, organizer, attendee count, whether it is online and its link. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/events",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_groups",
		"platform": "LinkedIn",
		"title": "Search LinkedIn groups",
		"description": "Find LinkedIn groups by keyword. Each result includes the group name, member count, description, logo and link. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/groups",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_jobs",
		"platform": "LinkedIn",
		"title": "Search LinkedIn jobs",
		"description": "Search LinkedIn job listings by keyword, with optional filters for location or geoId, distance, hiring companies, date posted, Easy Apply and under 10 applicants. Each result includes the job title, company, location, salary when listed and posting date. Costs 0.25 credits per result returned, with a minimum of 0.25 credits per request.",
		"method": "POST",
		"path": "/linkedin/search/jobs",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip (0–999). Defaults to 0. LinkedIn serves at most the first 1,000 job listings per search.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "location",
				"description": "Geographic location name to filter jobs by, e.g. \"San Francisco Bay Area\", \"India\", \"Remote\". Defaults to \"United States\" when neither `location` nor `geoId` is set.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "geoId",
				"description": "Exact LinkedIn numeric geo ID to filter jobs by (from `/linkedin/sales-navigator/search/filters` with `type: \"region\"`, e.g. \"102277331\" for San Francisco). Prefer this over `location` for unambiguous matching.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "distance",
				"description": "Maximum distance in miles from the chosen location (5, 10, 25, 50 or 100).",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "companyId",
				"description": "Only return jobs posted by this company, given as its numeric LinkedIn company ID (the `id` from the company endpoint, or `companyId` on a job result), e.g. \"1441\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "companyIds",
				"description": "Only return jobs posted by these companies, given as numeric LinkedIn company IDs, e.g. [\"1441\", \"2135371\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "datePosted",
				"description": "Restrict to posts published within a recent window.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"past-24h",
					"past-week",
					"past-month"
				]
			},
			{
				"name": "easyApply",
				"description": "When true, only return jobs with LinkedIn Easy Apply enabled.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "underTenApplicants",
				"description": "When true, only return jobs with fewer than 10 applicants.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_posts",
		"platform": "LinkedIn",
		"title": "Search LinkedIn posts",
		"description": "Search LinkedIn posts by keyword, sorted by relevance or newest first and optionally filtered by date window, content type, publishing or mentioned companies, author company, author industry and author job title. Each result includes the post text, author, link and reaction, comment and share counts. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/posts",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "sortOrder",
				"description": "Result ordering: \"date_posted\" for newest-first, \"relevance\" for LinkedIn ranking.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"date_posted",
					"relevance"
				]
			},
			{
				"name": "datePosted",
				"description": "Restrict to posts published within a recent window.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"past-24h",
					"past-week",
					"past-month"
				]
			},
			{
				"name": "contentType",
				"description": "Restrict to posts containing this media or content type.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"videos",
					"photos",
					"documents",
					"jobs"
				]
			},
			{
				"name": "fromOrganizationIds",
				"description": "Only return posts published by these company pages, given as numeric LinkedIn company IDs, e.g. [\"2135371\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "mentionsOrganizationIds",
				"description": "Only return posts mentioning these companies, given as numeric LinkedIn company IDs, e.g. [\"2135371\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "authorCompanyIds",
				"description": "Only return posts written by employees of these companies, given as numeric LinkedIn company IDs, e.g. [\"2135371\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "authorIndustries",
				"description": "Only return posts written by authors in these industries, e.g. [\"software-development\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "authorJobTitle",
				"description": "Only return posts written by authors with this job title, e.g. \"CEO\" or \"Software Engineer\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_products",
		"platform": "LinkedIn",
		"title": "Search LinkedIn products",
		"description": "Find software products listed on LinkedIn by keyword. Each result includes the product name, category, maker, description, top features, integrations and the companies that use it. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/products",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_schools",
		"platform": "LinkedIn",
		"title": "Search LinkedIn schools",
		"description": "Find schools and universities on LinkedIn by keyword. Each result includes the name, location, student and alumni count, description, logo and page link. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/schools",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_search_services",
		"platform": "LinkedIn",
		"title": "Search LinkedIn services",
		"description": "Find professionals offering services on LinkedIn by keyword and optional location IDs. Each result includes the provider's name, headline, location, the services they offer and their service page link. Costs 1 credit per result returned, with a minimum of 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/search/services",
		"fields": [
			{
				"name": "start",
				"description": "Number of results to skip. Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "keyword",
				"description": "Keyword(s) to search LinkedIn for, e.g. \"openai\", \"software engineer\", \"fintech\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "locationIds",
				"description": "Filter service providers by location geo IDs (from `/linkedin/sales-navigator/search/filters` with `type: \"region\"`, e.g. [\"102277331\"]).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_sales_navigator_search_people",
		"platform": "LinkedIn",
		"title": "Search people in LinkedIn Sales Navigator",
		"description": "Search LinkedIn professionals with Sales Navigator lead filters: keyword, current and past companies, company headcount and type, company headquarters, function, current and past job titles, seniority level, tenure, geography, postal code radius, industry, name, profile language, groups, schools, recent job changes and recent LinkedIn activity. Each result includes full current positions with company details and tenure, seniority levels, location and summary. Up to 100 leads per call, up to the first 2,500 results. Costs 3 credits per result returned, with a minimum of 3 credits per request.",
		"method": "POST",
		"path": "/linkedin/sales-navigator/search/people",
		"fields": [
			{
				"name": "keyword",
				"description": "Free-text keyword or boolean query across profiles, e.g. \"software engineer\" or \"CTO AND fintech\". Optional when at least one filter is provided.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "currentCompanies",
				"description": "Include leads currently at these companies — accepts numeric company IDs (e.g. \"2135371\" from the Sales Navigator company typeahead), organization URNs, or company names (e.g. \"Stripe\").",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCurrentCompanies",
				"description": "Exclude leads currently at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "pastCompanies",
				"description": "Include leads who previously worked at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedPastCompanies",
				"description": "Exclude leads who previously worked at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyHeadcounts",
				"description": "Filter by current employer headcount brackets.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyTypes",
				"description": "Filter by current employer ownership/organization type.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyHeadquartersIds",
				"description": "Include leads whose current company is headquartered in these geo IDs (from the filter autocomplete endpoint with `type: \"region\"`, e.g. \"102277331\").",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCompanyHeadquartersIds",
				"description": "Exclude leads whose current company is headquartered in these geo IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "functions",
				"description": "Include leads in these job functions / departments.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedFunctions",
				"description": "Exclude leads in these job functions / departments.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "currentTitles",
				"description": "Include leads with these current job titles — accepts title text (e.g. \"Software Engineer\", \"VP of Sales\") or numeric title IDs from the filter autocomplete endpoint (`type: \"title\"`).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCurrentTitles",
				"description": "Exclude leads with these current job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "pastTitles",
				"description": "Include leads who previously held these job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedPastTitles",
				"description": "Exclude leads who previously held these job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "seniorityLevels",
				"description": "Include leads at these seniority levels.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedSeniorityLevels",
				"description": "Exclude leads at these seniority levels.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsAtCurrentCompany",
				"description": "Filter by tenure at current company.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsInCurrentPosition",
				"description": "Filter by tenure in current role.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsOfExperience",
				"description": "Filter by total years of professional experience.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "regionIds",
				"description": "Include leads located in these geo IDs (from the filter autocomplete endpoint with `type: \"region\"`, e.g. \"102277331\" for San Francisco).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedRegionIds",
				"description": "Exclude leads located in these geo IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "postalCode",
				"description": "Filter leads within a mile radius of a postal code.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "location",
						"description": "Postal code text (e.g. \"94105\") or a postal-code geo ID from the filter autocomplete endpoint with `type: \"postal_code\"` (e.g. \"102658434\").",
						"required": true,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					},
					{
						"name": "radiusMiles",
						"description": "Search radius in miles around the postal code: 1, 5, 10, 25, 35, 50, 75 or 100. Defaults to 5.",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					}
				]
			},
			{
				"name": "industries",
				"description": "Include leads in these industries, e.g. [\"software-development\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedIndustries",
				"description": "Exclude leads in these industries.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "firstName",
				"description": "Filter leads by first name, e.g. \"John\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "lastName",
				"description": "Filter leads by last name, e.g. \"Smith\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profileLanguages",
				"description": "Filter by LinkedIn profile language.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "schoolIds",
				"description": "Include leads who attended these school IDs (from the filter autocomplete endpoint with `type: \"school\"` or `/linkedin/search/schools`, e.g. \"1792\" for Stanford University).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedSchoolIds",
				"description": "Exclude leads who attended these school IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "changedJobsRecently",
				"description": "When true, only return leads who changed jobs in the last 90 days.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "postedOnLinkedInRecently",
				"description": "When true, only return leads who posted on LinkedIn in the last 30 days.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–2499). Defaults to 0. Sales Navigator serves at most the first 2,500 leads per search.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_sales_navigator_search_companies",
		"platform": "LinkedIn",
		"title": "Search companies in LinkedIn Sales Navigator",
		"description": "Search LinkedIn companies with Sales Navigator account filters: keyword, annual revenue and currency, company headcount, headcount growth percentage, headquarters region or postal code radius, industry, follower count, department headcount and growth, Fortune rank, active hiring and recent activities (senior leadership changes, funding events). Each result includes name, description, industry, employee count and range, logo and spotlight badges. Up to 100 companies per call. Costs 3 credits per result returned, with a minimum of 3 credits per request.",
		"method": "POST",
		"path": "/linkedin/sales-navigator/search/companies",
		"fields": [
			{
				"name": "keyword",
				"description": "Free-text keyword or boolean query across company profiles, e.g. \"fintech\" or \"AI AND payments\". Optional when at least one filter is provided.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "annualRevenue",
				"description": "Filter companies by annual revenue (in millions) and currency (defaults to USD).",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "min",
						"description": "Minimum annual revenue in millions, e.g. 10 for 10M.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "max",
						"description": "Maximum annual revenue in millions, e.g. 100 for 100M.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "currency",
						"description": "Three-letter currency code for annual revenue. Defaults to \"USD\".",
						"required": false,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"USD",
							"AED",
							"AUD",
							"BRL",
							"CAD",
							"CNY",
							"DKK",
							"EUR",
							"GBP",
							"HKD",
							"IDR",
							"ILS",
							"INR",
							"JPY",
							"NOK",
							"NZD",
							"RUB",
							"SEK",
							"SGD",
							"THB",
							"TRY",
							"TWD"
						]
					}
				]
			},
			{
				"name": "companyHeadcounts",
				"description": "Filter by company employee headcount brackets.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "headcountGrowthPercent",
				"description": "Filter by overall company headcount growth percentage over the past year.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "min",
						"description": "Minimum growth percentage (inclusive), e.g. 10 or -20.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "max",
						"description": "Maximum growth percentage (inclusive), e.g. 50.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					}
				]
			},
			{
				"name": "regionIds",
				"description": "Include companies headquartered in these geo IDs (from the filter autocomplete endpoint with `type: \"region\"`, e.g. \"102277331\").",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedRegionIds",
				"description": "Exclude companies headquartered in these geo IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "postalCode",
				"description": "Filter companies headquartered within a mile radius of a postal code.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "location",
						"description": "Postal code text (e.g. \"94105\") or a postal-code geo ID from the filter autocomplete endpoint with `type: \"postal_code\"` (e.g. \"102658434\").",
						"required": true,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					},
					{
						"name": "radiusMiles",
						"description": "Search radius in miles around the postal code: 1, 5, 10, 25, 35, 50, 75 or 100. Defaults to 5.",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					}
				]
			},
			{
				"name": "industries",
				"description": "Include companies in these industries, e.g. [\"software-development\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedIndustries",
				"description": "Exclude companies in these industries.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "followerCounts",
				"description": "Filter by LinkedIn follower count brackets.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "departmentHeadcount",
				"description": "Filter companies by employee headcount in a specific department.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "department",
						"description": "Department / job function.",
						"required": true,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"accounting",
							"administrative",
							"arts-and-design",
							"business-development",
							"community-and-social-services",
							"consulting",
							"education",
							"engineering",
							"entrepreneurship",
							"finance",
							"healthcare-services",
							"human-resources",
							"information-technology",
							"legal",
							"marketing",
							"media-and-communication",
							"military-and-protective-services",
							"operations",
							"product-management",
							"program-and-project-management",
							"purchasing",
							"quality-assurance",
							"real-estate",
							"research",
							"sales",
							"customer-success-and-support"
						]
					},
					{
						"name": "min",
						"description": "Minimum headcount in this department.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "max",
						"description": "Maximum headcount in this department.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					}
				]
			},
			{
				"name": "departmentHeadcountGrowthPercent",
				"description": "Filter companies by percentage headcount growth in a specific department.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "min",
						"description": "Minimum growth percentage (inclusive), e.g. 10 or -20.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "max",
						"description": "Maximum growth percentage (inclusive), e.g. 50.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "department",
						"description": "Department / job function.",
						"required": true,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"accounting",
							"administrative",
							"arts-and-design",
							"business-development",
							"community-and-social-services",
							"consulting",
							"education",
							"engineering",
							"entrepreneurship",
							"finance",
							"healthcare-services",
							"human-resources",
							"information-technology",
							"legal",
							"marketing",
							"media-and-communication",
							"military-and-protective-services",
							"operations",
							"product-management",
							"program-and-project-management",
							"purchasing",
							"quality-assurance",
							"real-estate",
							"research",
							"sales",
							"customer-success-and-support"
						]
					}
				]
			},
			{
				"name": "fortuneRanks",
				"description": "Filter by Fortune 500 ranking bracket.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "hiringOnLinkedIn",
				"description": "When true, only return companies actively hiring on LinkedIn.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "recentActivities",
				"description": "Filter by recent company signals: senior leadership changes in the last 3 months or funding events in the past 12 months.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–1599). Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_sales_navigator_typeahead_companies",
		"platform": "LinkedIn",
		"title": "Autocomplete companies in LinkedIn Sales Navigator",
		"description": "Look up companies through the Sales Navigator company dropdown typeahead. Returns lightweight company matches with numeric company ID, name, industry, employee count range, headquarters address and logo. This list is not paginated: one request returns up to 25 matches, best match first. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/sales-navigator/typeahead/companies",
		"fields": [
			{
				"name": "query",
				"description": "Company name or prefix to look up in the Sales Navigator company dropdown typeahead, e.g. \"Stripe\" or \"OpenAI\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–25). Defaults to 25.",
				"required": false,
				"defaultLabel": "25",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_sales_navigator_search_filters",
		"platform": "LinkedIn",
		"title": "Autocomplete LinkedIn search filter IDs",
		"description": "Resolve a location (region or postal code), industry, school or job title name into the numeric LinkedIn IDs accepted by Sales Navigator and LinkedIn search filters. This list is not paginated: one request returns up to 25 matches, best match first. Costs 1 credit per request.",
		"method": "POST",
		"path": "/linkedin/sales-navigator/search/filters",
		"fields": [
			{
				"name": "type",
				"description": "Filter category to autocomplete: \"region\" (cities, states, countries), \"postal_code\" (ZIP/postal locations), \"school\" or \"title\" (job titles).",
				"required": true,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"region",
					"postal_code",
					"school",
					"title"
				]
			},
			{
				"name": "query",
				"description": "Search text to match filter values against, e.g. \"San Francisco\", \"94105\", \"Stanford\" or \"Product Manager\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–25). Defaults to 25.",
				"required": false,
				"defaultLabel": "25",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "linkedin_company_followers_start_job",
		"platform": "LinkedIn",
		"title": "Start collecting the followers of a LinkedIn company page",
		"description": "Start a background job that collects the people who follow any LinkedIn company page, up to 2,500 per job, optionally narrowed with the Sales Navigator lead filters (title, seniority, function, region, industry and more). This is not an instant endpoint: it returns a job at once, and the followers are collected in the background. Most jobs finish in about 10 minutes, and every job ends within 12 hours. Read the followers with the Get Company Followers Job endpoint (polling every few minutes is enough), or pass `webhookUrl` to receive them as they are collected. Starting a job costs 10 credits and holds 3 credits for every follower asked for, so your balance must cover 10 credits plus 3 per follower; when the job ends you are charged only for the followers it collected and the rest returns to your balance. Jobs are available once you have bought credits. A job and its followers are kept for 30 days. Costs 3 credits per result returned, with a minimum of 3 credits per request.",
		"method": "POST",
		"path": "/linkedin/company-followers/start-job",
		"fields": [
			{
				"name": "keyword",
				"description": "Free-text keyword or boolean query across profiles, e.g. \"software engineer\" or \"CTO AND fintech\". Optional when at least one filter is provided.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "currentCompanies",
				"description": "Include leads currently at these companies — accepts numeric company IDs (e.g. \"2135371\" from the Sales Navigator company typeahead), organization URNs, or company names (e.g. \"Stripe\").",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCurrentCompanies",
				"description": "Exclude leads currently at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "pastCompanies",
				"description": "Include leads who previously worked at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedPastCompanies",
				"description": "Exclude leads who previously worked at these companies (numeric company IDs, organization URNs, or company names).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyHeadcounts",
				"description": "Filter by current employer headcount brackets.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyTypes",
				"description": "Filter by current employer ownership/organization type.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "companyHeadquartersIds",
				"description": "Include leads whose current company is headquartered in these geo IDs (from the filter autocomplete endpoint with `type: \"region\"`, e.g. \"102277331\").",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCompanyHeadquartersIds",
				"description": "Exclude leads whose current company is headquartered in these geo IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "functions",
				"description": "Include leads in these job functions / departments.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedFunctions",
				"description": "Exclude leads in these job functions / departments.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "currentTitles",
				"description": "Include leads with these current job titles — accepts title text (e.g. \"Software Engineer\", \"VP of Sales\") or numeric title IDs from the filter autocomplete endpoint (`type: \"title\"`).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedCurrentTitles",
				"description": "Exclude leads with these current job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "pastTitles",
				"description": "Include leads who previously held these job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedPastTitles",
				"description": "Exclude leads who previously held these job titles (title text or numeric title IDs).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "seniorityLevels",
				"description": "Include leads at these seniority levels.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedSeniorityLevels",
				"description": "Exclude leads at these seniority levels.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsAtCurrentCompany",
				"description": "Filter by tenure at current company.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsInCurrentPosition",
				"description": "Filter by tenure in current role.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "yearsOfExperience",
				"description": "Filter by total years of professional experience.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "regionIds",
				"description": "Include leads located in these geo IDs (from the filter autocomplete endpoint with `type: \"region\"`, e.g. \"102277331\" for San Francisco).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedRegionIds",
				"description": "Exclude leads located in these geo IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "postalCode",
				"description": "Filter leads within a mile radius of a postal code.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "location",
						"description": "Postal code text (e.g. \"94105\") or a postal-code geo ID from the filter autocomplete endpoint with `type: \"postal_code\"` (e.g. \"102658434\").",
						"required": true,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					},
					{
						"name": "radiusMiles",
						"description": "Search radius in miles around the postal code: 1, 5, 10, 25, 35, 50, 75 or 100. Defaults to 5.",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					}
				]
			},
			{
				"name": "industries",
				"description": "Include leads in these industries, e.g. [\"software-development\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedIndustries",
				"description": "Exclude leads in these industries.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "firstName",
				"description": "Filter leads by first name, e.g. \"John\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "lastName",
				"description": "Filter leads by last name, e.g. \"Smith\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profileLanguages",
				"description": "Filter by LinkedIn profile language.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "schoolIds",
				"description": "Include leads who attended these school IDs (from the filter autocomplete endpoint with `type: \"school\"` or `/linkedin/search/schools`, e.g. \"1792\" for Stanford University).",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "excludedSchoolIds",
				"description": "Exclude leads who attended these school IDs.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "changedJobsRecently",
				"description": "When true, only return leads who changed jobs in the last 90 days.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "postedOnLinkedInRecently",
				"description": "When true, only return leads who posted on LinkedIn in the last 30 days.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "company",
				"description": "The company whose followers to collect: its numeric LinkedIn company ID (e.g. \"1441\"), its universal name (the slug in linkedin.com/company/<universalName>, e.g. \"openai\") or its company page link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "How many followers to collect (1–2500). Defaults to 2500. The job ends early when fewer followers match.",
				"required": false,
				"defaultLabel": "2500",
				"type": "number",
				"integer": true
			},
			{
				"name": "webhookUrl",
				"description": "An HTTPS URL to receive followers as they are collected. Each batch is sent as a JSON POST with the job and its new followers, and a last POST with no followers tells you the job ended. Omit it to fetch followers with the Get Company Followers Job endpoint instead.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			}
		]
	},
	{
		"id": "linkedin_company_followers_get_job",
		"platform": "LinkedIn",
		"title": "Get a LinkedIn company followers job and its followers",
		"description": "Get a company followers job started with the Start Company Followers Job endpoint: its status, how many followers it has collected, and one page of them in the order they were collected, with name, headline, location and current positions. Followers appear while the job runs; once its status is \"completed\" or \"failed\" no more arrive. Jobs are slow by design (about 10 minutes on average, at most 12 hours), so poll every few minutes. Free to call. Costs 0 credits per request.",
		"method": "POST",
		"path": "/linkedin/company-followers/get-job",
		"fields": [
			{
				"name": "jobId",
				"description": "The `jobId` the Start Company Followers Job endpoint returned.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–2499). Defaults to 0.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			}
		]
	},
	{
		"id": "reddit_get_post",
		"platform": "Reddit",
		"title": "Fetch a Reddit post with its comments",
		"description": "Get a Reddit post from its URL together with its first comments. Returns the title, body, author, subreddit, score, upvote ratio, comment count and links, plus up to 50 comments from the top of the thread, replies included, nested under the comments they answer. To read every comment, use `/reddit/list-post-comments`. Costs 0.5 credits per request.",
		"method": "POST",
		"path": "/reddit/get-post",
		"fields": [
			{
				"name": "url",
				"description": "Link to the Reddit post to fetch (with or without query), e.g. \"https://www.reddit.com/r/programming/comments/1u3a0cd/title/\". A redd.it short link works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Comment ordering. Defaults to the subreddit's suggested sort, usually \"best\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"best",
					"top",
					"new",
					"controversial",
					"old",
					"qa"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_get_comment",
		"platform": "Reddit",
		"title": "Fetch a single Reddit comment with its thread",
		"description": "Get a single Reddit comment from its permalink, together with the post it was left on and up to 50 of the replies beneath it, nested under the comments they answer. To list every reply, use `/reddit/list-comment-replies`. Costs 0.5 credits per request.",
		"method": "POST",
		"path": "/reddit/get-comment",
		"fields": [
			{
				"name": "permalink",
				"description": "Permalink of the Reddit comment to fetch — an absolute URL or a site-relative path, e.g. \"/r/programming/comments/1u3a0cd/title/labc123/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Ordering of the replies. Defaults to the subreddit's suggested sort, usually \"best\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"best",
					"top",
					"new",
					"controversial",
					"old",
					"qa"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_post_comments",
		"platform": "Reddit",
		"title": "List the comments on a Reddit post",
		"description": "List every comment on a Reddit post, in any of the sort orders Reddit offers, the way the post page loads them. A page holds top-level comments, each with its text, author, score, awards and the first replies beneath it. A comment with replies left out has a `moreRepliesCursor`: send it as `cursor` to load more of its replies, just like clicking \"more replies\". Send `nextCursor` as `cursor` for the next page, and keep going until it is null. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-post-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor` for the next page, or a comment's `moreRepliesCursor` to load more of that comment's replies. Omit it for the first page of top-level comments.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "Link to the Reddit post to fetch (with or without query), e.g. \"https://www.reddit.com/r/programming/comments/1u3a0cd/title/\". A redd.it short link works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Comment ordering. Defaults to the subreddit's suggested sort, usually \"best\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"best",
					"top",
					"new",
					"controversial",
					"old",
					"qa"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–50). Defaults to 50.",
				"required": false,
				"defaultLabel": "50",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_comment_replies",
		"platform": "Reddit",
		"title": "List every reply beneath a Reddit comment",
		"description": "List every reply beneath a Reddit comment, at any depth, including the ones Reddit hides behind \"more replies\", as one flat list. Each reply has its text, author, score, depth below the comment and the `parentId` of the comment it answers, so you can rebuild the tree. Send `nextCursor` as `cursor` for the next page and keep going until it is null; a page can hold fewer replies than `count` before the end, because Reddit loads replies in small batches. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-comment-replies",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "permalink",
				"description": "Permalink of the Reddit comment whose replies to list — an absolute URL or a site-relative path, e.g. \"/r/programming/comments/1u3a0cd/title/labc123/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Ordering of the replies. Defaults to the subreddit's suggested sort, usually \"best\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"best",
					"top",
					"new",
					"controversial",
					"old",
					"qa"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–50). Defaults to 50.",
				"required": false,
				"defaultLabel": "50",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_get_subreddit",
		"platform": "Reddit",
		"title": "Reddit: Fetch subreddit metadata",
		"description": "Get the details of a subreddit by name: title, description, subscriber count, creation date, icon and banner, posting settings and the community rules. Costs 0.5 credits per request.",
		"method": "POST",
		"path": "/reddit/get-subreddit",
		"fields": [
			{
				"name": "subreddit",
				"description": "Subreddit name, with or without the \"r/\" prefix, or the subreddit link, e.g. \"programming\" or \"https://www.reddit.com/r/programming/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_get_user",
		"platform": "Reddit",
		"title": "Fetch a Reddit user profile",
		"description": "Get a Reddit user's public profile by username: post and comment karma, account creation date, avatar and whether the account is verified, a moderator or has Reddit Premium. Costs 0.5 credits per request.",
		"method": "POST",
		"path": "/reddit/get-user",
		"fields": [
			{
				"name": "username",
				"description": "Reddit username, with or without the \"u/\" prefix, or the profile link, e.g. \"spez\" or \"https://www.reddit.com/user/spez/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_user_posts",
		"platform": "Reddit",
		"title": "List a Reddit user's posts",
		"description": "List the most recent posts a Reddit user has submitted, with the title, body, subreddit, score, comment count and link of each. Page through older posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-user-posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "username",
				"description": "Reddit username, with or without the \"u/\" prefix, or the profile link, e.g. \"spez\" or \"https://www.reddit.com/user/spez/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"new\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"new",
					"hot",
					"top",
					"controversial"
				]
			},
			{
				"name": "time",
				"description": "Time window for the \"top\" and \"controversial\" sorts. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_user_comments",
		"platform": "Reddit",
		"title": "List a Reddit user's comments",
		"description": "List the most recent comments a Reddit user has written. Each comment includes its text, score and subreddit, along with the title, link and author of the post it was left on. Page through older comments with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-user-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "username",
				"description": "Reddit username, with or without the \"u/\" prefix, or the profile link, e.g. \"spez\" or \"https://www.reddit.com/user/spez/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"new\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"new",
					"hot",
					"top",
					"controversial"
				]
			},
			{
				"name": "time",
				"description": "Time window for the \"top\" and \"controversial\" sorts. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_user_overview",
		"platform": "Reddit",
		"title": "List a Reddit user's mixed post/comment activity",
		"description": "List a Reddit user's recent activity, posts and comments together in the order they were made, as it appears on their profile. Page through older activity with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-user-overview",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "username",
				"description": "Reddit username, with or without the \"u/\" prefix, or the profile link, e.g. \"spez\" or \"https://www.reddit.com/user/spez/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"new\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"new",
					"hot",
					"top",
					"controversial"
				]
			},
			{
				"name": "time",
				"description": "Time window for the \"top\" and \"controversial\" sorts. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_subreddit_posts",
		"platform": "Reddit",
		"title": "Reddit: List posts in a subreddit feed",
		"description": "List the posts in a subreddit sorted by hot, new, top or rising, optionally limited to a time window. Each post includes the title, body, author, score, comment count and link. Page through results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-subreddit-posts",
		"fields": [
			{
				"name": "subreddit",
				"description": "Subreddit name, with or without the \"r/\" prefix, or the subreddit link, e.g. \"programming\" or \"https://www.reddit.com/r/programming/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Feed ordering. Defaults to \"hot\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hot",
					"new",
					"top",
					"rising"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_list_subreddit_comments",
		"platform": "Reddit",
		"title": "Reddit: List recent comments in a subreddit",
		"description": "List the newest comments posted across a subreddit, with the text, author and score of each and the post it was left on. Page through results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/list-subreddit-comments",
		"fields": [
			{
				"name": "subreddit",
				"description": "Subreddit name, with or without the \"r/\" prefix, or the subreddit link, e.g. \"programming\" or \"https://www.reddit.com/r/programming/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_search_all",
		"platform": "Reddit",
		"title": "Search Reddit across posts, communities and users",
		"description": "Search Reddit for a phrase and get matching posts, communities and users in one call, sorted by relevance, hot, top, new or comment count and optionally limited to a time window. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/search/all",
		"fields": [
			{
				"name": "query",
				"description": "The text to search Reddit for, e.g. \"openai\", \"best keyboard\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "subreddit",
				"description": "Restrict the search to a single subreddit (name with or without the \"r/\" prefix). Only applies to post search.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"hot",
					"top",
					"new",
					"comments"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_search_communities",
		"platform": "Reddit",
		"title": "Search Reddit communities",
		"description": "Search Reddit for communities matching a phrase. Each result includes the subreddit name, description, weekly visitors and contributions, icon and link. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/search/communities",
		"fields": [
			{
				"name": "query",
				"description": "The text to search Reddit for, e.g. \"openai\", \"best keyboard\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "subreddit",
				"description": "Restrict the search to a single subreddit (name with or without the \"r/\" prefix). Only applies to post search.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"hot",
					"top",
					"new",
					"comments"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_search_posts",
		"platform": "Reddit",
		"title": "Search Reddit posts",
		"description": "Search Reddit posts by phrase, across all of Reddit or within one subreddit, sorted by relevance, hot, top, new or comment count. Each result includes the title, author, subreddit, score, comment count and, when Reddit shows one, a passage matching the query. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/search/posts",
		"fields": [
			{
				"name": "query",
				"description": "The text to search Reddit for, e.g. \"openai\", \"best keyboard\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "subreddit",
				"description": "Restrict the search to a single subreddit (name with or without the \"r/\" prefix). Only applies to post search.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"hot",
					"top",
					"new",
					"comments"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_search_users",
		"platform": "Reddit",
		"title": "Search Reddit users",
		"description": "Search Reddit for user accounts matching a phrase. Each result includes the username, total karma, avatar and profile link. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/search/users",
		"fields": [
			{
				"name": "query",
				"description": "The text to search Reddit for, e.g. \"openai\", \"best keyboard\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "subreddit",
				"description": "Restrict the search to a single subreddit (name with or without the \"r/\" prefix). Only applies to post search.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"hot",
					"top",
					"new",
					"comments"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "reddit_search_comments",
		"platform": "Reddit",
		"title": "Search Reddit comments",
		"description": "Search Reddit comments by phrase. Each result includes the comment text and link along with the title and subreddit of the post it was left on. Costs 1 credit per request.",
		"method": "POST",
		"path": "/reddit/search/comments",
		"fields": [
			{
				"name": "query",
				"description": "The text to search Reddit for, e.g. \"openai\", \"best keyboard\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "subreddit",
				"description": "Restrict the search to a single subreddit (name with or without the \"r/\" prefix). Only applies to post search.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Result ordering. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"hot",
					"top",
					"new",
					"comments"
				]
			},
			{
				"name": "time",
				"description": "Restrict results to a recent window. Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"hour",
					"day",
					"week",
					"month",
					"year",
					"all"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_tweet_detail",
		"platform": "X (Twitter)",
		"title": "X (Twitter): Fetch a tweet with its reply thread",
		"description": "Get a tweet by its ID together with the first page of replies beneath it. Returns the text, author, timestamp and like, retweet, reply, quote, bookmark and view counts for the tweet and each reply. Load more replies with `/x/get-tweet-replies`. Costs 0.25 credits per request.",
		"method": "POST",
		"path": "/x/get-tweet-detail",
		"fields": [
			{
				"name": "tweetId",
				"description": "Numeric ID of the focal tweet to expand, or the tweet link, e.g. \"1234567890\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sortOrder",
				"description": "Reply ordering: \"Relevance\" for X's ranking (default), \"Recency\" for newest first, \"Likes\" for most liked first.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"Relevance",
					"Recency",
					"Likes"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_tweet_replies",
		"platform": "X (Twitter)",
		"title": "X (Twitter): List the replies to a tweet",
		"description": "List the replies beneath a tweet, with the threads under each one. Returns the text, author, timestamp and engagement counts for each reply. Page through them with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-tweet-replies",
		"fields": [
			{
				"name": "tweetId",
				"description": "Numeric ID of the tweet whose replies to list, or the tweet link, e.g. \"1234567890\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sortOrder",
				"description": "Reply ordering: \"Relevance\" for X's ranking (default), \"Recency\" for newest first, \"Likes\" for most liked first.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"Relevance",
					"Recency",
					"Likes"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_search",
		"platform": "X (Twitter)",
		"title": "Search tweets with X advanced-search operators",
		"description": "Search tweets with the same operators as X advanced search, such as from:, since:, min_faves: and lang:. Sort by latest or top and get each tweet's text, author, media, links and engagement counts. Costs 0.25 credits per result returned, with a minimum of 0.25 credits per request.",
		"method": "POST",
		"path": "/x/search",
		"fields": [
			{
				"name": "query",
				"description": "Raw search query — supports all X advanced-search operators, e.g. \"openai lang:en\". At most 512 characters, the longest search X accepts; withinHours and lang are added to the query and count toward it.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "withinHours",
				"description": "Only return tweets newer than this many hours.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": false
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sortOrder",
				"description": "Result ordering: \"Latest\" = chronological newest-first (default), \"Top\" = X's engagement ranking.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"Latest",
					"Top"
				]
			},
			{
				"name": "lang",
				"description": "BCP-47 language filter e.g. \"en\", \"ja\" (maps to `lang:XX`).",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_search_users",
		"platform": "X (Twitter)",
		"title": "Search X users",
		"description": "Search X accounts by name or keyword. Each result includes the handle, display name, bio, location, website, avatar and follower, following and tweet counts. Costs 0.25 credits per result returned, with a minimum of 0.25 credits per request.",
		"method": "POST",
		"path": "/x/search/users",
		"fields": [
			{
				"name": "query",
				"description": "Raw search query — supports all X advanced-search operators, e.g. \"openai lang:en\". At most 512 characters, the longest search X accepts; withinHours and lang are added to the query and count toward it.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_user",
		"platform": "X (Twitter)",
		"title": "Fetch an X user profile by handle",
		"description": "Get an X profile by handle: display name, bio, location, website, avatar and banner, follower, following, tweet and like counts, verification status, pinned tweet and join date. Costs 0.25 credits per request.",
		"method": "POST",
		"path": "/x/get-user",
		"fields": [
			{
				"name": "handle",
				"description": "X handle / screen name, with or without the @, or the profile link, e.g. \"elonmusk\" or \"https://x.com/elonmusk\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_user_tweets",
		"platform": "X (Twitter)",
		"title": "List an X user's tweets timeline",
		"description": "List the tweets an X account has posted, using its numeric user ID from the user profile endpoint. Each tweet includes the text, timestamp, media and like, retweet, reply and view counts. Load older tweets with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-user-tweets",
		"fields": [
			{
				"name": "userId",
				"description": "The user, as a handle, a profile link or the numeric user ID (rest_id), e.g. \"@elonmusk\", \"https://x.com/elonmusk\" or \"44196397\". Prefer the handle with its @: a value of digits only is read as a user ID, so a handle made of digits only needs the @.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_user_replies",
		"platform": "X (Twitter)",
		"title": "List an X user's replies",
		"description": "List the replies an X account has posted to other tweets, using its numeric user ID. Each reply includes the text, the tweet it answers, timestamp and engagement counts. Load older replies with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-user-replies",
		"fields": [
			{
				"name": "userId",
				"description": "The user, as a handle, a profile link or the numeric user ID (rest_id), e.g. \"@elonmusk\", \"https://x.com/elonmusk\" or \"44196397\". Prefer the handle with its @: a value of digits only is read as a user ID, so a handle made of digits only needs the @.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_user_media",
		"platform": "X (Twitter)",
		"title": "List an X user's media tweets",
		"description": "List the tweets with photos or videos an X account has posted, using its numeric user ID. Each tweet includes direct media links, the text, timestamp and engagement counts. Load older tweets with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-user-media",
		"fields": [
			{
				"name": "userId",
				"description": "The user, as a handle, a profile link or the numeric user ID (rest_id), e.g. \"@elonmusk\", \"https://x.com/elonmusk\" or \"44196397\". Prefer the handle with its @: a value of digits only is read as a user ID, so a handle made of digits only needs the @.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_followers",
		"platform": "X (Twitter)",
		"title": "List an X user's followers",
		"description": "List the accounts that follow an X user, using its numeric user ID. Each follower includes the handle, display name, bio, location and follower and following counts. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-followers",
		"fields": [
			{
				"name": "userId",
				"description": "The user, as a handle, a profile link or the numeric user ID (rest_id), e.g. \"@elonmusk\", \"https://x.com/elonmusk\" or \"44196397\". Prefer the handle with its @: a value of digits only is read as a user ID, so a handle made of digits only needs the @.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–50). Defaults to 50.",
				"required": false,
				"defaultLabel": "50",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_following",
		"platform": "X (Twitter)",
		"title": "List the accounts an X user follows",
		"description": "List the accounts an X user follows, using its numeric user ID. Each account includes the handle, display name, bio, location and follower and following counts. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-following",
		"fields": [
			{
				"name": "userId",
				"description": "The user, as a handle, a profile link or the numeric user ID (rest_id), e.g. \"@elonmusk\", \"https://x.com/elonmusk\" or \"44196397\". Prefer the handle with its @: a value of digits only is read as a user ID, so a handle made of digits only needs the @.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–50). Defaults to 50.",
				"required": false,
				"defaultLabel": "50",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_tweet_retweeters",
		"platform": "X (Twitter)",
		"title": "X (Twitter): List the users who retweeted a tweet",
		"description": "List the accounts that retweeted a tweet, with each account's handle, display name, bio and follower and following counts. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-tweet-retweeters",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "tweetId",
				"description": "Numeric ID of the tweet whose retweeters to list, or the tweet link, e.g. \"1234567890\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "x_get_tweet_quotes",
		"platform": "X (Twitter)",
		"title": "X (Twitter): List quote tweets of a tweet",
		"description": "List the quote tweets of a tweet, the posts that shared it with added commentary, sorted by latest or top. Each includes the text, author, media and engagement counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/x/get-tweet-quotes",
		"fields": [
			{
				"name": "tweetId",
				"description": "Numeric ID of the tweet whose quote tweets to list, or the tweet link, e.g. \"1234567890\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sortOrder",
				"description": "Result ordering: \"Latest\" = chronological newest-first (default), \"Top\" = X's engagement ranking.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"Latest",
					"Top"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_get_profile",
		"platform": "GitHub",
		"title": "Fetch a GitHub user's profile and pinned repositories",
		"description": "Get a GitHub user's public profile by username: name, bio, company, location, website, X handle, follower and repository counts, join date and pinned repositories. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/get-profile",
		"fields": [
			{
				"name": "username",
				"description": "GitHub username or organization login, or the profile link, e.g. \"torvalds\", \"vercel\" or \"https://github.com/torvalds\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_get_contributions",
		"platform": "GitHub",
		"title": "Fetch a GitHub user's contribution calendar and totals",
		"description": "Get a GitHub user's contribution graph for a date range of up to one year: the contribution count for each day plus totals for commits, issues, pull requests, reviews and new repositories. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/get-contributions",
		"fields": [
			{
				"name": "username",
				"description": "GitHub username (login), or the profile link, e.g. \"torvalds\" or \"https://github.com/torvalds\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "from",
				"description": "ISO-8601 start of the contribution window (inclusive), e.g. \"2025-01-01T00:00:00Z\". Defaults to one year ago. Must be within one year of `to`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "datetime"
			},
			{
				"name": "to",
				"description": "ISO-8601 end of the contribution window (inclusive), e.g. \"2025-12-31T00:00:00Z\". Defaults to now.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "datetime"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_list_repositories",
		"platform": "GitHub",
		"title": "List a GitHub user's public repositories",
		"description": "List a GitHub user's public repositories, sorted by last push or another order. Each repository includes its description, primary language, star, fork and watcher counts and whether it is a fork or archived. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/list-repositories",
		"fields": [
			{
				"name": "username",
				"description": "GitHub username or organization login, or the profile link, e.g. \"torvalds\", \"vercel\" or \"https://github.com/torvalds\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "order",
				"description": "Sort order for the repositories. Defaults to \"pushed\".",
				"required": false,
				"defaultLabel": "pushed",
				"type": "enum",
				"options": [
					"pushed",
					"updated",
					"created",
					"name",
					"stars"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_list_starred",
		"platform": "GitHub",
		"title": "List the repositories a GitHub user has starred",
		"description": "List the repositories a GitHub user has starred, with each repository's owner, description, primary language and star and fork counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/list-starred",
		"fields": [
			{
				"name": "username",
				"description": "GitHub username (login), or the profile link, e.g. \"torvalds\" or \"https://github.com/torvalds\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_list_projects",
		"platform": "GitHub",
		"title": "List a GitHub user's public projects",
		"description": "List a GitHub user's public project boards, with each project's title, description, link, open or closed state and creation and update dates. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/list-projects",
		"fields": [
			{
				"name": "username",
				"description": "GitHub username or organization login, or the profile link, e.g. \"torvalds\", \"vercel\" or \"https://github.com/torvalds\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_repositories",
		"platform": "GitHub",
		"title": "Search public GitHub repositories",
		"description": "Search public GitHub repositories by keyword and filter by owner, language, stars, forks, topics, license or creation and last-push date. Each result includes the description, primary language and star and fork counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-repositories",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "language",
				"description": "Primary language, e.g. \"TypeScript\". Maps to `language:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "stars",
				"description": "Filter by star count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "forks",
				"description": "Filter by fork count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "size",
				"description": "Filter by repository size in KB. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "pushed",
				"description": "Filter by date of last push. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "topics",
				"description": "Require each of these topics. Maps to `topic:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "license",
				"description": "SPDX license key, e.g. \"mit\". Maps to `license:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "archived",
				"description": "Filter by archived state. Maps to `archived:`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "fork",
				"description": "Whether to include forks: \"exclude\" (default), \"include\" (`fork:true`), or \"only\" (`fork:only`).",
				"required": false,
				"defaultLabel": "exclude",
				"type": "enum",
				"options": [
					"exclude",
					"include",
					"only"
				]
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"stars",
					"forks",
					"updated",
					"help-wanted-issues"
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_code",
		"platform": "GitHub",
		"title": "Search code across public GitHub repositories",
		"description": "Search source code across public GitHub repositories, filtered by language, file extension, file name, path, owner or repository. Each result gives the file name, path, link and the repository it belongs to. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-code",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "language",
				"description": "Programming language, e.g. \"Go\". Maps to `language:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "extension",
				"description": "File extension without the dot, e.g. \"ts\". Maps to `extension:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "filename",
				"description": "Exact file name, e.g. \"package.json\". Maps to `filename:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "path",
				"description": "Path prefix within the repo, e.g. \"src/app\". Maps to `path:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "fork",
				"description": "Whether to include forks. Defaults to excluding them.",
				"required": false,
				"defaultLabel": "exclude",
				"type": "enum",
				"options": [
					"exclude",
					"include"
				]
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"indexed"
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–999). Defaults to 0. Only the first 1,000 results of a search can be paged through.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_commits",
		"platform": "GitHub",
		"title": "Search commits across public GitHub repositories",
		"description": "Search commits across public GitHub repositories by message, author, committer, date or hash. Each result includes the commit message, SHA, author, committer, link and repository. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-commits",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "author",
				"description": "Commits authored by this GitHub user. Maps to `author:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "committer",
				"description": "Commits committed by this GitHub user. Maps to `committer:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "authoredDate",
				"description": "Filter by author date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "committedDate",
				"description": "Filter by commit date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "hash",
				"description": "Commits with this SHA (or prefix). Maps to `hash:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "merge",
				"description": "Only merge commits (true) or exclude them (false). Maps to `merge:`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"author-date",
					"committer-date"
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–999). Defaults to 0. Only the first 1,000 results of a search can be paged through.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_issues",
		"platform": "GitHub",
		"title": "Search GitHub issues",
		"description": "Search GitHub issues by keyword and filter by repository, state, author, assignee, labels, comment count or date. Each result includes the title, state, author, labels, comment count and dates. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-issues",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "language",
				"description": "Language of the containing repo. Maps to `language:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "state",
				"description": "Issue/PR state. Maps to `state:`.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"open",
					"closed"
				]
			},
			{
				"name": "author",
				"description": "Opened by this user. Maps to `author:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "assignee",
				"description": "Assigned to this user. Maps to `assignee:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "mentions",
				"description": "Mentioning this user. Maps to `mentions:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "labels",
				"description": "Require each of these labels. Maps to `label:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "comments",
				"description": "Filter by comment count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "updated",
				"description": "Filter by last update date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "closed",
				"description": "Filter by closed date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "reason",
				"description": "State reason for closed issues. Maps to `reason:`.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"completed",
					"not-planned",
					"reopened"
				]
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"created",
					"updated",
					"comments"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_pull_requests",
		"platform": "GitHub",
		"title": "Search GitHub pull requests",
		"description": "Search GitHub pull requests by keyword and filter by repository, state, author, labels, review status, draft state or merge date. Each result includes the title, state, author, merge status, labels and dates. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-pull-requests",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "language",
				"description": "Language of the containing repo. Maps to `language:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "state",
				"description": "Issue/PR state. Maps to `state:`.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"open",
					"closed"
				]
			},
			{
				"name": "author",
				"description": "Opened by this user. Maps to `author:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "assignee",
				"description": "Assigned to this user. Maps to `assignee:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "mentions",
				"description": "Mentioning this user. Maps to `mentions:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "labels",
				"description": "Require each of these labels. Maps to `label:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "comments",
				"description": "Filter by comment count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "updated",
				"description": "Filter by last update date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "closed",
				"description": "Filter by closed date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "draft",
				"description": "Filter by draft state. Maps to `draft:`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "merged",
				"description": "Filter by merge date (only merged PRs). Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "review",
				"description": "Review status. Maps to `review:`.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"none",
					"required",
					"approved",
					"changes-requested"
				]
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"created",
					"updated",
					"comments"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_discussions",
		"platform": "GitHub",
		"title": "Search GitHub discussions",
		"description": "Search GitHub Discussions by keyword and filter by repository, author, comment count, date or whether they are answered. Each result includes the title, category, author, comment count and answered status. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-discussions",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "owners",
				"description": "Limit to these owners (users or orgs). Maps to `user:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "repos",
				"description": "Limit to these \"owner/name\" repositories. Maps to `repo:`.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "author",
				"description": "Opened by this user. Maps to `author:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "comments",
				"description": "Filter by comment count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "updated",
				"description": "Filter by last update date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "answered",
				"description": "Whether the discussion is answered. Maps to `is:answered`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_users",
		"platform": "GitHub",
		"title": "Search GitHub users and organizations",
		"description": "Search GitHub users and organizations by keyword, name, location, language, follower count, repository count or join date. Each result includes the username, name, bio, location and follower and repository counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-users",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "type",
				"description": "Restrict to users or organizations. Maps to `type:`.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"user",
					"org"
				]
			},
			{
				"name": "fullName",
				"description": "Match a display name, e.g. \"Grace Hopper\". Maps to `fullname:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "location",
				"description": "Profile location, e.g. \"San Francisco\". Maps to `location:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "language",
				"description": "Users who code in this language. Maps to `language:`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "followers",
				"description": "Filter by follower count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "repos",
				"description": "Filter by public repository count. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by account creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "sort",
				"description": "Sort field. Defaults to relevance (\"best-match\").",
				"required": false,
				"defaultLabel": "best-match",
				"type": "enum",
				"options": [
					"best-match",
					"followers",
					"repositories",
					"joined"
				]
			},
			{
				"name": "order",
				"description": "Sort direction. Defaults to \"desc\".",
				"required": false,
				"defaultLabel": "desc",
				"type": "enum",
				"options": [
					"desc",
					"asc"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "github_search_topics",
		"platform": "GitHub",
		"title": "Search GitHub topics",
		"description": "Search GitHub topics by keyword, optionally limited to featured or curated topics. Each result includes the topic name, display name, description and who created it. Costs 1 credit per request.",
		"method": "POST",
		"path": "/github/search-topics",
		"fields": [
			{
				"name": "query",
				"description": "Free-text search terms, matched against the default fields for this search type, e.g. \"web framework\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "featured",
				"description": "Only featured topics. Maps to `is:featured`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "curated",
				"description": "Only curated topics. Maps to `is:curated`.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "repositories",
				"description": "Filter by number of repositories using the topic. Provide any of gt / gte / lt / lte; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly greater than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "gte",
						"description": "Greater than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lt",
						"description": "Strictly less than this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "lte",
						"description": "Less than or equal to this value.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "created",
				"description": "Filter by topic creation date. Provide any of gt / gte / lt / lte as YYYY-MM-DD dates; combine a lower and upper bound for a range.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "gt",
						"description": "Strictly after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "gte",
						"description": "On or after this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lt",
						"description": "Strictly before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					},
					{
						"name": "lte",
						"description": "On or before this date (YYYY-MM-DD).",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "date"
					}
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "start",
				"description": "Number of results to skip (0–999). Defaults to 0. Only the first 1,000 results of a search can be paged through.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user_reels",
		"platform": "Instagram",
		"title": "Instagram: List profile Reels",
		"description": "List Reels from a public Instagram profile with media links, engagement counts, collaborator IDs and owner details. Continue with nextCursor. Instagram may include other profile videos. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user-reels",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_tagged_posts",
		"platform": "Instagram",
		"title": "Instagram: List posts tagging a profile",
		"description": "List public posts in which an Instagram account is tagged, including captions, media links and engagement counts. Continue with nextCursor; Instagram controls which tagged posts are visible. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/tagged-posts",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_stories",
		"platform": "Instagram",
		"title": "Instagram: Get current profile stories",
		"description": "Get the stories currently available on a public Instagram profile, including media variants, publish and expiration times, author details, mentions, links and shared posts. Returns an empty stories list when none are available. Stories are not paginated: every available story comes back in one response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/stories",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_highlights",
		"platform": "Instagram",
		"title": "Instagram: List profile highlights",
		"description": "List saved story highlights on a public Instagram profile, including highlight IDs, titles and cover images. Use a highlight ID with the highlight endpoint to retrieve its stories. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/highlights",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_highlight",
		"platform": "Instagram",
		"title": "Instagram: Get a highlight and its stories",
		"description": "Get a saved Instagram highlight and its available stories, including media variants, publish times, author details, mentions, links and shared posts. Saved highlights do not expire. Stories are not paginated: every story in the highlight comes back in one response. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/highlight",
		"fields": [
			{
				"name": "highlightId",
				"description": "Numeric highlight ID, highlight:<ID>, or an Instagram stories/highlights link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_post_likers",
		"platform": "Instagram",
		"title": "Instagram: Get post likers",
		"description": "Get the liker accounts Instagram exposes for a post or Reel, with usernames, names, profile images, private and verified flags, and the total liker count. Instagram can limit this list, so it is not a complete audience export. This list is not paginated: one request returns the results we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/post-likers",
		"fields": [
			{
				"name": "shortcode",
				"description": "Post shortcode, or the post or Reel link, e.g. \"DA1b2C3d4E5\" or \"https://www.instagram.com/p/DA1b2C3d4E5/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_comment_replies",
		"platform": "Instagram",
		"title": "Instagram: List replies to a comment",
		"description": "List the accessible replies to an Instagram post comment in chronological order, including text, author, publish time, like count, the parent comment and total reply count. Supply the post shortcode and parent comment ID. Continue with nextCursor. Instagram may return a different page size than requested. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/comment-replies",
		"fields": [
			{
				"name": "shortcode",
				"description": "Post shortcode, or the post or Reel link, e.g. \"DA1b2C3d4E5\" or \"https://www.instagram.com/p/DA1b2C3d4E5/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "commentId",
				"description": "Numeric ID of the parent comment.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_location",
		"platform": "Instagram",
		"title": "Instagram: Get location details",
		"description": "Get an Instagram location by its numeric ID or location link. Returns its name, coordinates, category, post count, address, price range and hours status. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/location",
		"fields": [
			{
				"name": "locationId",
				"description": "Numeric Instagram location ID or an instagram.com/explore/locations/<ID>/ link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_location_posts",
		"platform": "Instagram",
		"title": "Instagram: List posts at a location",
		"description": "List posts Instagram associates with a location, including captions, image and video URLs, publish times, engagement counts, tagged users and place details. Results use Instagram’s ranked order and may include nearby places. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/location-posts",
		"fields": [
			{
				"name": "locationId",
				"description": "Numeric Instagram location ID or an instagram.com/explore/locations/<ID>/ link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_search",
		"platform": "Instagram",
		"title": "Instagram: Search posts by keyword or hashtag",
		"description": "Search public Instagram posts and Reels by keyword or hashtag. Returns media links, captions, publish times, engagement counts and owner details, with nextCursor for more results. Search results reflect Instagram’s ranking and available content. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/search",
		"fields": [
			{
				"name": "query",
				"description": null,
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user",
		"platform": "Instagram",
		"title": "Instagram: Get user profile by username",
		"description": "Get a public Instagram profile by username: full name, bio, bio links, profile picture, follower, following and post counts, and whether the account is private, verified or a business. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user_posts",
		"platform": "Instagram",
		"title": "Instagram: Get paginated user posts",
		"description": "List the posts on an Instagram profile. Each post includes the caption, image or video link, like and comment counts, timestamp and, for videos, the view count. Page through older posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user-posts",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_followers",
		"platform": "Instagram",
		"title": "Instagram: Get paginated user followers",
		"description": "List the followers of an Instagram account, with each follower's username, full name, profile picture and whether they are private or verified. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/followers",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_following",
		"platform": "Instagram",
		"title": "Instagram: Get paginated users followed by the user",
		"description": "List the accounts an Instagram user follows, with each account's username, full name, profile picture and whether it is private or verified. Page through the list with `cursor`, or get all of it in one response with `fullList`, within a credit budget you set. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/following",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "fullList",
				"description": "Fetch the whole following list in one response instead of a page.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "fetchFullFollowing",
						"description": "Return every account the user follows in one response, ignoring `count` and `cursor`. When the list comes back shorter than the following count on the profile, it is checked again to find the accounts missing from it.",
						"required": true,
						"defaultLabel": null,
						"type": "boolean"
					},
					{
						"name": "maxCredits",
						"description": "The most credits this request may spend, held from your balance while it runs; whatever it does not use is returned. The list costs 1 credit per 10 accounts, and checking it again costs 1 credit per 30 accounts checked, until it is complete or this budget runs out. Must cover the full list at 1 credit per 10 accounts, e.g. at least 48 for an account following 478.",
						"required": true,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					}
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_post",
		"platform": "Instagram",
		"title": "Instagram: Get post details by shortcode",
		"description": "Get an Instagram post or Reel by its shortcode, the code in its link (instagram.com/p/<shortcode>). Returns the caption, image or video link, like and comment counts, timestamp and, for videos, the view count. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/post",
		"fields": [
			{
				"name": "shortcode",
				"description": "Post shortcode, or the post or Reel link, e.g. \"DA1b2C3d4E5\" or \"https://www.instagram.com/p/DA1b2C3d4E5/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_post_comments",
		"platform": "Instagram",
		"title": "Instagram: Get comments on a post",
		"description": "List the comments on an Instagram post or Reel by its shortcode. Each comment includes the text, author, time posted and like count. Page through the comments with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/post-comments",
		"fields": [
			{
				"name": "shortcode",
				"description": "Post shortcode, or the post or Reel link, e.g. \"DA1b2C3d4E5\" or \"https://www.instagram.com/p/DA1b2C3d4E5/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Comment order: \"top\" (Instagram's ranking) or \"newest\" first. Defaults to \"top\".",
				"required": false,
				"defaultLabel": "top",
				"type": "enum",
				"options": [
					"top",
					"newest"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_search_users",
		"platform": "Instagram",
		"title": "Instagram: Search users",
		"description": "Search Instagram accounts by name or keyword. Each result includes the username, full name, bio, profile picture, follower and post counts, and whether the account is private, verified or a business. This list is not paginated: one request returns the results we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/search-users",
		"fields": [
			{
				"name": "query",
				"description": null,
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user_by_id",
		"platform": "Instagram",
		"title": "Instagram: Get user profile by user ID",
		"description": "Get a public Instagram profile from its numeric user ID: username, full name, bio, bio links, profile picture, follower, following and post counts, and whether the account is private, verified or a business. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user-by-id",
		"fields": [
			{
				"name": "userId",
				"description": "Numeric Instagram user ID, e.g. \"787132\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user_about",
		"platform": "Instagram",
		"title": "Instagram: Get account details from \"About this account\"",
		"description": "Get the details Instagram shows under \"About this account\": the month and year the account joined, the country it is based in, whether it is verified, how many usernames it has used before and how many profiles share many of its followers. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user-about",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_hashtag_posts",
		"platform": "Instagram",
		"title": "Instagram: List posts with a hashtag",
		"description": "List the top posts, the newest posts or the Reels on an Instagram hashtag page, with captions, media links, publish times, engagement counts, owner details and the audio each Reel uses. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/hashtag-posts",
		"fields": [
			{
				"name": "hashtag",
				"description": "Hashtag with or without the #, or its link, e.g. \"sunset\" or \"https://www.instagram.com/explore/tags/sunset/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "tab",
				"description": "Which hashtag tab to list: \"top\" for top posts, \"recent\" for the newest posts, or \"reels\" for Reels. Defaults to \"top\".",
				"required": false,
				"defaultLabel": "top",
				"type": "enum",
				"options": [
					"top",
					"recent",
					"reels"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_audio",
		"platform": "Instagram",
		"title": "Instagram: Get audio details",
		"description": "Get a song or original sound used in Instagram Reels by its audio ID or audio page link: title, artist, length, cover image, a downloadable audio file, whether it is trending and how many Reels use it. Get audio IDs from the audio field of a Reel. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/audio",
		"fields": [
			{
				"name": "audioId",
				"description": "Numeric audio ID, or the audio page link, e.g. \"6516695721690591\" or \"https://www.instagram.com/reels/audio/6516695721690591/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_audio_reels",
		"platform": "Instagram",
		"title": "Instagram: List Reels using an audio",
		"description": "List the Reels that use a song or original sound, with captions, media links, publish times, engagement counts and owner details. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/audio-reels",
		"fields": [
			{
				"name": "audioId",
				"description": "Numeric audio ID, or the audio page link, e.g. \"6516695721690591\" or \"https://www.instagram.com/reels/audio/6516695721690591/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_trending_reels",
		"platform": "Instagram",
		"title": "Instagram: List trending Reels",
		"description": "List the Reels Instagram’s Reels tab is recommending right now, with captions, media links, publish times, engagement counts, owner details and the audio each one uses. Continue with nextCursor. Recommendations change between requests. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/trending-reels",
		"fields": [
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_explore_posts",
		"platform": "Instagram",
		"title": "Instagram: List popular Explore posts",
		"description": "List the popular posts and Reels on Instagram’s Explore page, the same for every visitor rather than tailored to one account. Each post includes the caption, media links, publish time, engagement counts and owner details. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/explore-posts",
		"fields": [
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_user_reposts",
		"platform": "Instagram",
		"title": "Instagram: List posts reposted by a profile",
		"description": "List posts and Reels reposted on a public Instagram profile, including captions, media links, engagement counts, coauthors and original owner details. Continue with nextCursor. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/user-reposts",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_similar_accounts",
		"platform": "Instagram",
		"title": "Instagram: Get similar accounts for a profile",
		"description": "Get the accounts Instagram suggests as similar to a profile, including usernames, full names, profile pictures, verified and private flags and suggestion context. This list is not paginated: one request returns the suggested accounts we could get. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/similar-accounts",
		"fields": [
			{
				"name": "username",
				"description": "Instagram username, or the profile link, e.g. \"instagram\" or \"https://www.instagram.com/instagram/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_hashtag",
		"platform": "Instagram",
		"title": "Instagram: Get hashtag details",
		"description": "Get metadata for an Instagram hashtag by name or link: hashtag ID, canonical name, URL, total post count, formatted post count, subtitle and whether it is trending. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/hashtag",
		"fields": [
			{
				"name": "hashtag",
				"description": "Hashtag with or without the #, or its link, e.g. \"sunset\" or \"https://www.instagram.com/explore/tags/sunset/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_search_hashtags",
		"platform": "Instagram",
		"title": "Instagram: Search hashtags",
		"description": "Search Instagram hashtags by keyword, returning each hashtag’s ID, name, URL, post count and summary subtitle. This list is not paginated: one request returns the matching hashtags we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/search-hashtags",
		"fields": [
			{
				"name": "query",
				"description": "Keyword or hashtag to search for, with or without the leading #, e.g. \"travel\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_search_locations",
		"platform": "Instagram",
		"title": "Instagram: Search locations",
		"description": "Search Instagram locations by place name, city or landmark, optionally biased by latitude and longitude. Returns location IDs (usable with getLocation and getLocationPosts), names, subtitles, URLs and coordinates. This list is not paginated: one request returns the matching locations we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/search-locations",
		"fields": [
			{
				"name": "query",
				"description": "Place name, city, venue or landmark to search for, e.g. \"Eiffel Tower\" or \"Paris\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "latitude",
				"description": "Optional latitude to bias results toward an area.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": false
			},
			{
				"name": "longitude",
				"description": "Optional longitude to bias results toward an area.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": false
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_search_music",
		"platform": "Instagram",
		"title": "Instagram: Search music tracks",
		"description": "Search Instagram music tracks by song title, artist name or keyword. Returns audio IDs (usable with getAudio and getAudioReels), titles, artists, durations, cover art, 30-second audio previews, highlight timestamps and trending flags. This list is not paginated: one request returns the matching tracks we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/search-music",
		"fields": [
			{
				"name": "query",
				"description": "Song title, artist name or keyword to search Instagram music for, e.g. \"Taylor Swift\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_trending_music",
		"platform": "Instagram",
		"title": "Instagram: Get trending music tracks",
		"description": "Get the trending music tracks Instagram is featuring right now, with audio IDs (usable with getAudio and getAudioReels), titles, artists, durations, Reel counts, cover art, 30-second audio previews and highlight timestamps. This list is not paginated: one request returns the trending tracks we could get. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/trending-music",
		"fields": [
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "instagram_story",
		"platform": "Instagram",
		"title": "Instagram: Get a single story by ID or link",
		"description": "Get one public Instagram Story by its numeric story ID or story link, including image and video download URLs, media renditions, dimensions, duration, publish and expiration times, owner details and stickers. Costs 1 credit per request.",
		"method": "POST",
		"path": "/instagram/story",
		"fields": [
			{
				"name": "storyId",
				"description": "Numeric story ID, or a story link, e.g. \"4042783334026277316\" or \"https://www.instagram.com/stories/natgeo/4042783334026277316/\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user",
		"platform": "TikTok",
		"title": "Fetch a TikTok user by username",
		"description": "Get a public TikTok profile by username: nickname, bio, avatar, verification status, whether the account is private and its comment, duet and stitch settings. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user",
		"fields": [
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_posts",
		"platform": "TikTok",
		"title": "Get a TikTok user's posts",
		"description": "List the videos and photo posts on a public TikTok account by username. Each post includes the caption, view, like, comment, share and save counts, sound, hashtags and cover image. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–35). Defaults to 35.",
				"required": false,
				"defaultLabel": "35",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_liked_videos",
		"platform": "TikTok",
		"title": "Get the videos a TikTok user liked",
		"description": "List the posts a TikTok account liked, by username. Works for accounts that show their liked videos publicly. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-liked-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_reposts",
		"platform": "TikTok",
		"title": "Get the videos a TikTok user reposted",
		"description": "List the posts a TikTok account reposted to its followers, by username, each with its original creator. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-reposts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_followers",
		"platform": "TikTok",
		"title": "Get a TikTok user's followers",
		"description": "List the followers of a public TikTok account by username, with each follower’s username, nickname, bio, avatar and follower counts. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-followers",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_following",
		"platform": "TikTok",
		"title": "Get the accounts a TikTok user follows",
		"description": "List the accounts a public TikTok user follows, by username, with each account’s username, nickname, bio, avatar and follower counts. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-following",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_user_playlists",
		"platform": "TikTok",
		"title": "Get a TikTok user's playlists",
		"description": "List the playlists a TikTok creator made, by username, with each playlist’s ID, name, cover and number of posts. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-user-playlists",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "uniqueId",
				"description": "TikTok username, with or without @, or the profile link, for example \"tiktok\" or \"https://www.tiktok.com/@tiktok\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_playlist_videos",
		"platform": "TikTok",
		"title": "Get the videos in a TikTok playlist",
		"description": "List the posts in a TikTok creator playlist by playlist ID, in playlist order. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-playlist-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "playlistId",
				"description": "Playlist ID, as returned by `getUserPlaylists`, or the playlist URL.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_video",
		"platform": "TikTok",
		"title": "Fetch a TikTok video by ID",
		"description": "Get a TikTok video or photo post by ID: caption, view, like, comment, share and save counts, creator, sound, hashtags, mentions, tagged place, cover image and subtitle files. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-video",
		"fields": [
			{
				"name": "videoId",
				"description": "Post ID, the number at the end of the post URL, or the post URL itself, for example \"7698770783367171359\" or \"https://www.tiktok.com/@tiktok/video/7698770783367171359\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_video_comments",
		"platform": "TikTok",
		"title": "Get the comments on a TikTok video",
		"description": "List the top-level comments on a TikTok post by ID, with each comment’s text, like and reply counts, author and whether the creator liked or pinned it. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-video-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "videoId",
				"description": "Post ID, the number at the end of the post URL, or the post URL itself, for example \"7698770783367171359\" or \"https://www.tiktok.com/@tiktok/video/7698770783367171359\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_comment_replies",
		"platform": "TikTok",
		"title": "Get the replies to a TikTok comment",
		"description": "List the replies to a comment on a TikTok post, with each reply’s text, like count and author. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-comment-replies",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "videoId",
				"description": "Post ID, the number at the end of the post URL, or the post URL itself, for example \"7698770783367171359\" or \"https://www.tiktok.com/@tiktok/video/7698770783367171359\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "commentId",
				"description": "ID of the comment whose replies to list.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_related_videos",
		"platform": "TikTok",
		"title": "Get videos related to a TikTok video",
		"description": "Get the posts TikTok recommends alongside a post, by post ID. This list is not paginated: one request returns the results we could get, which is not always every match. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-related-videos",
		"fields": [
			{
				"name": "videoId",
				"description": "Post ID, the number at the end of the post URL, or the post URL itself, for example \"7698770783367171359\" or \"https://www.tiktok.com/@tiktok/video/7698770783367171359\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_hashtag",
		"platform": "TikTok",
		"title": "Fetch a TikTok hashtag",
		"description": "Look up a TikTok hashtag by name and get its ID, description, number of videos and total views. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-hashtag",
		"fields": [
			{
				"name": "hashtag",
				"description": "Hashtag name, with or without #, or the hashtag link, for example \"cooking\" or \"https://www.tiktok.com/tag/cooking\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_hashtag_videos",
		"platform": "TikTok",
		"title": "Get the videos for a TikTok hashtag",
		"description": "List the posts made with a TikTok hashtag, by hashtag name, in the order TikTok shows them on the hashtag page. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-hashtag-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "hashtag",
				"description": "Hashtag name, with or without #, or the hashtag link, for example \"cooking\" or \"https://www.tiktok.com/tag/cooking\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_sound",
		"platform": "TikTok",
		"title": "Fetch a TikTok sound by ID",
		"description": "Get a TikTok sound by ID: title, artist, duration, cover image, audio link, whether it is an original sound and how many videos use it. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-sound",
		"fields": [
			{
				"name": "soundId",
				"description": "Sound ID, the number at the end of the sound URL or a post’s `sound.id`. The sound URL itself works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_get_sound_videos",
		"platform": "TikTok",
		"title": "Get the videos that use a TikTok sound",
		"description": "List the posts that use a TikTok sound, by sound ID, in the order TikTok shows them on the sound’s page. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/get-sound-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "soundId",
				"description": "Sound ID, the number at the end of the sound URL or a post’s `sound.id`. The sound URL itself works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_search_users",
		"platform": "TikTok",
		"title": "Search TikTok accounts",
		"description": "Find TikTok accounts by keyword, with each account’s username, nickname, bio, avatar, follower and like counts and verification status. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/search-users",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "Search keywords, for example \"street food\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "tiktok_search_videos",
		"platform": "TikTok",
		"title": "Search TikTok videos",
		"description": "Search TikTok posts by keyword. Each result includes the caption, view, like, comment and share counts, creator, sound and hashtags. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/tiktok/search-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "Search keywords, for example \"street food\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "meta_ads_search",
		"platform": "Meta Ads",
		"title": "Search ads in the Meta Ad Library",
		"description": "Search ads running on Facebook, Instagram and Meta’s other apps by keyword or advertiser, with filters for country, active status, ad category, media type, platform, language and dates. Each ad includes its text, images, videos, carousel cards, link, call to action, run dates, platforms and advertiser, plus spend, impressions and the paid-for-by disclaimer for ads about social issues, elections or politics. Costs 0.25 credits per result returned, with a minimum of 0.25 credits per request.",
		"method": "POST",
		"path": "/meta-ads/search",
		"fields": [
			{
				"name": "q",
				"description": "Keywords to search the ads’ text for, e.g. \"running shoes\". Leave it out to list every ad matching the other filters.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "pageId",
				"description": "Only return ads from this advertiser: its Facebook Page ID, e.g. \"15087023444\", as returned in `page.id` or by the advertiser search. The Ad Library link of the advertiser’s ads (`?view_all_page_id=<id>`) works too.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "exactPhrase",
				"description": "Match `q` as an exact phrase instead of matching any ad that has all its words. Defaults to false.",
				"required": false,
				"defaultLabel": "false",
				"type": "boolean"
			},
			{
				"name": "country",
				"description": "Two-letter country code to search ads shown in, e.g. \"US\" or \"GB\", or \"ALL\" for every country. Defaults to \"ALL\".",
				"required": false,
				"defaultLabel": "ALL",
				"type": "string",
				"input": "text"
			},
			{
				"name": "activeStatus",
				"description": "Return ads that are still running (\"active\"), that stopped (\"inactive\"), or both (\"all\"). Defaults to \"active\".",
				"required": false,
				"defaultLabel": "active",
				"type": "enum",
				"options": [
					"active",
					"inactive",
					"all"
				]
			},
			{
				"name": "adType",
				"description": "Ad category: \"all\", \"political_and_issue_ads\" (social issues, elections or politics), \"housing_ads\", \"employment_ads\" or \"credit_ads\". Defaults to \"all\".",
				"required": false,
				"defaultLabel": "all",
				"type": "enum",
				"options": [
					"all",
					"political_and_issue_ads",
					"housing_ads",
					"employment_ads",
					"credit_ads"
				]
			},
			{
				"name": "mediaType",
				"description": "Media in the ad: \"all\", \"image\", \"meme\", \"image_and_meme\", \"video\", or \"none\" for ads with no image or video. Defaults to \"all\".",
				"required": false,
				"defaultLabel": "all",
				"type": "enum",
				"options": [
					"all",
					"image",
					"meme",
					"image_and_meme",
					"video",
					"none"
				]
			},
			{
				"name": "platforms",
				"description": "Only return ads running on these platforms, e.g. [\"instagram\"]. Leave it out for every platform.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "languages",
				"description": "Only return ads in these languages, as two-letter codes, e.g. [\"en\", \"es\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "startDate",
				"description": "Only return ads that ran on or after this date (YYYY-MM-DD), e.g. \"2026-01-01\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "endDate",
				"description": "Only return ads that ran on or before this date (YYYY-MM-DD), e.g. \"2026-03-31\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "sortBy",
				"description": "Order of the ads: most seen first (\"impressions\"), or recently started ads first (\"recent\"), which Meta orders roughly rather than strictly by start date. Defaults to \"impressions\".",
				"required": false,
				"defaultLabel": "impressions",
				"type": "enum",
				"options": [
					"impressions",
					"recent"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "meta_ads_get_ad_details",
		"platform": "Meta Ads",
		"title": "Fetch an ad from the Meta Ad Library by its ID",
		"description": "Get one ad from the Meta Ad Library by its Library ID or link: its creative, run dates, platforms and advertiser, who paid for it and who it benefits, and where Meta publishes them, its targeting, reach by country, age and gender, and the audience of ads about social issues, elections or politics. Costs 1 credit per request.",
		"method": "POST",
		"path": "/meta-ads/get-ad-details",
		"fields": [
			{
				"name": "adId",
				"description": "Ad Library ID of the ad, or its Ad Library link, e.g. \"1806650610330561\" or \"https://www.facebook.com/ads/library/?id=1806650610330561\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "meta_ads_search_companies",
		"platform": "Meta Ads",
		"title": "Search advertisers in the Meta Ad Library",
		"description": "Find advertisers in the Meta Ad Library by brand or page name. Each result includes the Page ID to search the advertiser’s ads with, the page’s name, username, category, likes, verification and country, and its linked Instagram account. Returns up to 15 advertisers; this list is not paginated. Costs 1 credit per request.",
		"method": "POST",
		"path": "/meta-ads/search-companies",
		"fields": [
			{
				"name": "q",
				"description": "Name of the brand or advertiser to look for, e.g. \"nike\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "country",
				"description": "Two-letter country code to favor advertisers from, e.g. \"US\", or \"ALL\". Defaults to \"ALL\".",
				"required": false,
				"defaultLabel": "ALL",
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "meta_ads_get_company",
		"platform": "Meta Ads",
		"title": "Fetch an advertiser from the Meta Ad Library by Page ID",
		"description": "Get an advertiser from the Meta Ad Library by its Facebook Page ID: the page and its linked Instagram account, its About text, how many ads it has, the organization Meta confirmed owns it, when it was created or renamed, where the people managing it are, and for advertisers of ads about social issues, elections or politics, their spend and targeting over the last 30 days. Costs 1 credit per request.",
		"method": "POST",
		"path": "/meta-ads/get-company",
		"fields": [
			{
				"name": "pageId",
				"description": "Facebook Page ID of the advertiser, e.g. \"15087023444\", as returned in `page.id` or by the advertiser search. The Ad Library link of the advertiser’s ads (`?view_all_page_id=<id>`) works too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_video",
		"platform": "YouTube",
		"title": "Fetch a video's full details and transcript from its YouTube link",
		"description": "Get a YouTube video's details from any video link, including Shorts and live streams: title, description, channel, duration, view and like counts, publish date, keywords and thumbnails, plus its timed transcript in the language you choose. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-video",
		"fields": [
			{
				"name": "url",
				"description": "The video to fetch. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "includeTranscript",
				"description": "Whether to also fetch the timed transcript in the same call. Defaults to true.",
				"required": false,
				"defaultLabel": "true",
				"type": "boolean"
			},
			{
				"name": "transcriptLanguage",
				"description": "Preferred transcript language as a BCP-47 code, e.g. \"en\" or \"pt-BR\". Defaults to the video's own default caption track.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_video_transcript",
		"platform": "YouTube",
		"title": "Get a YouTube video's transcript in any of its caption languages",
		"description": "Get a YouTube video's timed transcript from its link, in the caption language you choose or the one YouTube shows first, with every caption track the video has. A video with no captions, or none in the language asked for, returns a 404. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-video-transcript",
		"fields": [
			{
				"name": "url",
				"description": "The video whose transcript to fetch. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "language",
				"description": "Caption language to read, as a language code such as \"en\" or \"pt-BR\"; \"en\" also matches \"en-US\". Defaults to the caption track YouTube shows first. The languages a video has are listed in `captionTracks`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_video_subtitles",
		"platform": "YouTube",
		"title": "Download a YouTube video's subtitles as SRT or WebVTT",
		"description": "Get a YouTube video's captions as a ready-to-save SRT or WebVTT subtitle file, in the caption language you choose or the one YouTube shows first. A video with no captions, or none in the language asked for, returns a 404. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-video-subtitles",
		"fields": [
			{
				"name": "url",
				"description": "The video whose transcript to fetch. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "language",
				"description": "Caption language to read, as a language code such as \"en\" or \"pt-BR\"; \"en\" also matches \"en-US\". Defaults to the caption track YouTube shows first. The languages a video has are listed in `captionTracks`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "format",
				"description": "Subtitle file format: \"srt\" (SubRip) or \"vtt\" (WebVTT). Defaults to \"srt\".",
				"required": false,
				"defaultLabel": "srt",
				"type": "enum",
				"options": [
					"srt",
					"vtt"
				]
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_search",
		"platform": "YouTube",
		"title": "Search YouTube videos, Shorts, channels and playlists",
		"description": "Search YouTube by keyword and get videos, Shorts, channels and playlists in YouTube's order, each tagged with its `type`. Narrow the results to one kind, sort by relevance or view count, and filter videos by upload date, length and features such as 4K, live or Creative Commons. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/search",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "Search keywords, e.g. \"lofi hip hop\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "type",
				"description": "Which kind of result to return: \"all\" (the mixed results YouTube shows by default), \"video\", \"short\", \"channel\" or \"playlist\". Defaults to \"all\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"all",
					"video",
					"short",
					"channel",
					"playlist"
				]
			},
			{
				"name": "sortBy",
				"description": "Result order: \"relevance\" (YouTube's default) or \"viewCount\" (most viewed first). Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"viewCount"
				]
			},
			{
				"name": "uploadDate",
				"description": "Only return videos uploaded in the last day, week, month or year. Applies to videos and Shorts, so channels and playlists are left out when it is set.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"today",
					"week",
					"month",
					"year"
				]
			},
			{
				"name": "duration",
				"description": "Only return videos of this length: under 3 minutes, 3 to 20 minutes, or over 20 minutes. Applies to videos and Shorts, so channels and playlists are left out when it is set.",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"under3Minutes",
					"3to20Minutes",
					"over20Minutes"
				]
			},
			{
				"name": "features",
				"description": "Only return videos that have all of these features, as in YouTube's search filters: \"live\" (live now), \"4k\", \"hd\", \"subtitles\" (subtitles or closed captions), \"creativeCommons\" (Creative Commons license), \"360\" (360°), \"vr180\", \"3d\", \"hdr\", \"location\" (tagged with a place) or \"purchased\" (bought by the viewer, which signed-out searches never match). Applies to videos and Shorts, so channels and playlists are left out when it is set.",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_search_suggestions",
		"platform": "YouTube",
		"title": "Get YouTube search suggestions for a query",
		"description": "Get the searches YouTube suggests as a query is typed into its search box, most popular first, for the language and country you choose. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-search-suggestions",
		"fields": [
			{
				"name": "query",
				"description": "The start of a search, e.g. \"how to bake\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "language",
				"description": "Language of the suggestions, as a language code such as \"en\" or \"pt-BR\". Defaults to \"en\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "country",
				"description": "Country whose searches the suggestions come from, as a two-letter code such as \"US\" or \"IN\". Defaults to \"US\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_hashtag_videos",
		"platform": "YouTube",
		"title": "List the videos or Shorts on a YouTube hashtag",
		"description": "List the videos or Shorts on a hashtag's YouTube page, in YouTube's order, with how many videos and channels use the hashtag. Accepts the hashtag with or without \"#\", or its link. Page through results with the `cursor` from the previous response's `nextCursor`. For some hashtags YouTube shows only one page of videos, so `nextCursor` is null after the first page. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-hashtag-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "hashtag",
				"description": "The hashtag, with or without \"#\", or its YouTube link, e.g. \"#minecraft\", \"minecraft\" or \"https://www.youtube.com/hashtag/minecraft\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "type",
				"description": "Which tab of the hashtag page to list: \"videos\" (the default) or \"shorts\".",
				"required": false,
				"defaultLabel": "videos",
				"type": "enum",
				"options": [
					"videos",
					"shorts"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_playlist",
		"platform": "YouTube",
		"title": "Fetch a YouTube playlist's details and videos",
		"description": "Get a YouTube playlist from its link or ID: title, description, owner channel, video and view counts and when it was last updated, plus its videos in playlist order with each one's position, duration, views and channel. Page through the videos with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-playlist",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "The playlist to fetch. Accepts any YouTube link with a `list=` parameter, such as \"https://www.youtube.com/playlist?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI\" or a watch link playing the playlist, or a bare playlist ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–100). Defaults to 100.",
				"required": false,
				"defaultLabel": "100",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_video_comments",
		"platform": "YouTube",
		"title": "Get the comments on a YouTube video",
		"description": "List the top-level comments on a YouTube video or Short from its link, top or newest first. Each comment includes its text, author, like and reply counts, when it was posted and whether the channel pinned or hearted it. The first page also gives the video's total comment count. Page through results with the `cursor` from the previous response's `nextCursor`. A video with comments turned off returns an empty list, with a `warning` saying so. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-video-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "The video whose comments to list. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Comment order: \"top\" (the most popular first, as YouTube shows by default) or \"newest\" (most recent first). Defaults to \"top\".",
				"required": false,
				"defaultLabel": "top",
				"type": "enum",
				"options": [
					"top",
					"newest"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_comment_replies",
		"platform": "YouTube",
		"title": "Get the replies to a YouTube comment",
		"description": "List the replies to a comment on a YouTube video, by the video link and the comment ID, in the order YouTube shows them. Each reply includes its text, author, like count, when it was posted and the comment it answers. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-comment-replies",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "The video the comment is on. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "commentId",
				"description": "ID of the comment whose replies to list, as returned in a comment's `id`, e.g. \"UgwPwTibxdgqCHZxktd4AaABAg\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_related_videos",
		"platform": "YouTube",
		"title": "Get the videos YouTube recommends next to a video",
		"description": "List the videos and Shorts YouTube recommends next to a video, from its link, with each one's title, channel, duration, view count and publish time. Page through results with the `cursor` from the previous response's `nextCursor`. Recommendations change between requests. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-related-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "The video to find related videos for. Accepts any YouTube video link — watch, youtu.be, Shorts, embed, or live — or a bare 11-character video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–20). Defaults to 20.",
				"required": false,
				"defaultLabel": "20",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel",
		"platform": "YouTube",
		"title": "Fetch a YouTube channel's profile and About details",
		"description": "Get a YouTube channel's profile from its link, handle or channel ID: name, handle, full description, avatar and banner, verified badge, subscriber, video and total view counts, joined date, country, the links it lists and its keywords. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel",
		"fields": [
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel_videos",
		"platform": "YouTube",
		"title": "List a YouTube channel's videos",
		"description": "List the videos on a YouTube channel's Videos tab, newest first, from its link, handle or channel ID, with each one's title, duration, view count and publish time. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel_shorts",
		"platform": "YouTube",
		"title": "List a YouTube channel's Shorts",
		"description": "List the Shorts on a YouTube channel's Shorts tab, newest first, from its link, handle or channel ID, with each one's title, view count and thumbnail. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel-shorts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–48). Defaults to 48.",
				"required": false,
				"defaultLabel": "48",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel_streams",
		"platform": "YouTube",
		"title": "List a YouTube channel's live streams",
		"description": "List the streams on a YouTube channel's Live tab from its link, handle or channel ID: streams on air now and scheduled ones first, then past streams, newest first. Each has its title, length, views (or the number watching while on air) and when it was streamed. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel-streams",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel_playlists",
		"platform": "YouTube",
		"title": "List a YouTube channel's playlists",
		"description": "List the playlists on a YouTube channel's Playlists tab, from its link, handle or channel ID, with each one's title, video count and cover image. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel-playlists",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–30). Defaults to 30.",
				"required": false,
				"defaultLabel": "30",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_channel_posts",
		"platform": "YouTube",
		"title": "List a YouTube channel's community posts",
		"description": "List the posts on a YouTube channel's Posts tab, newest first, from its link, handle or channel ID. Each post includes its text, images, poll choices and total votes, attached video, like and comment counts and when it was posted. Page through results with the `cursor` from the previous response's `nextCursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-channel-posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "channel",
				"description": "The channel: its link, its handle, or its channel ID, e.g. \"https://www.youtube.com/@RickAstleyYT\", \"@RickAstleyYT\" or \"UCuAXFkgsw1L7xaCfnd5JJOw\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "youtube_get_post",
		"platform": "YouTube",
		"title": "Fetch one YouTube community post",
		"description": "Get one YouTube community post from its link or ID: its text, images, poll choices and total votes, attached video, like and comment counts, author and when it was posted. Costs 1 credit per request.",
		"method": "POST",
		"path": "/youtube/get-post",
		"fields": [
			{
				"name": "url",
				"description": "The post: its link or its post ID, e.g. \"https://www.youtube.com/post/Ugkx2lkCYp85jak0n5z7-bq_4ug2Rntk9iWT\" or \"Ugkx2lkCYp85jak0n5z7-bq_4ug2Rntk9iWT\". Older links to a channel's Community tab with `lb=` work too.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile",
		"platform": "Facebook",
		"title": "Get a Facebook profile or Page",
		"description": "Get a Facebook profile or Page from its link, username or numeric ID: name, username, bio, category, verified badge, follower and following counts, intro details such as city, work, address and contact email, websites, and profile and cover pictures. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile",
		"fields": [
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_posts",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile posts",
		"description": "List the posts of a Facebook profile or Page, newest first. Each post includes its text, author, date, photos and videos, shared link or post, reactions by type, and comment and share counts. Page through older posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–3). Defaults to 3.",
				"required": false,
				"defaultLabel": "3",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_photos",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile photos",
		"description": "List the photos a Facebook profile or Page posted, in the order its Photos tab shows them, with each photo's link, full size image URL, dimensions and description. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-photos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_reels",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile reels",
		"description": "List the reels on a Facebook profile or Page's Reels tab, with each reel's caption, video file, thumbnail, duration, date, play count, reactions, comments and shares. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-reels",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_videos",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile videos",
		"description": "List the videos on the Videos tab of a Facebook Page or professional profile, newest first, with each video's title, text, video file, thumbnail, duration, date, play count and reactions by type. A personal profile has no Videos tab and returns an empty list. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–6). Defaults to 6.",
				"required": false,
				"defaultLabel": "6",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_followers",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile followers",
		"description": "List the people and Pages that follow a Facebook profile or Page, newest first, with each one's profile link, picture, verified badge and the line Facebook shows under the name. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-followers",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_following",
		"platform": "Facebook",
		"title": "Facebook: Get paginated profile following",
		"description": "List the people and Pages a Facebook profile or Page follows, with each one's profile link, picture, verified badge and the line Facebook shows under the name. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-following",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_about",
		"platform": "Facebook",
		"title": "Get a Facebook profile About tab",
		"description": "Get every section of a Facebook profile or Page About tab: work, education, places lived, contact info, links, category, personal details and privacy and legal info. Each field comes with the lines shown under it, such as dates, and the Pages it links to. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-about",
		"fields": [
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_mentions",
		"platform": "Facebook",
		"title": "List posts that mention a Facebook Page",
		"description": "List the public posts on a Facebook Page or profile Mentions tab: posts that tag or mention it, with their text, author, date, media, reactions, comment and share counts. Page through older posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-mentions",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–3). Defaults to 3.",
				"required": false,
				"defaultLabel": "3",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_profile_events",
		"platform": "Facebook",
		"title": "List the events a Facebook Page hosts",
		"description": "List the upcoming or past events a Facebook Page or profile hosts, with each event's name, start time, venue, city, cover image and canceled state. Page through the events with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-profile-events",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "profile",
				"description": "The profile or Page: its link, username or numeric ID, e.g. \"https://www.facebook.com/NASA\", \"NASA\" or \"100044561550831\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "timeframe",
				"description": "Which events to list: \"upcoming\" or \"past\". Defaults to \"upcoming\".",
				"required": false,
				"defaultLabel": "upcoming",
				"type": "enum",
				"options": [
					"upcoming",
					"past"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_post",
		"platform": "Facebook",
		"title": "Get a Facebook post from its link",
		"description": "Get one Facebook post from its link, from a profile, Page or group: text, author, date, group, photos and videos, shared link or post, reactions by type, and comment and share counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-post",
		"fields": [
			{
				"name": "url",
				"description": "Link to the post, e.g. \"https://www.facebook.com/NASA/posts/pfbid0sWE…\", a group post link, a share link such as \"https://www.facebook.com/share/p/1DnHdkn7c7/\", or a permalink.php or story.php link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_video",
		"platform": "Facebook",
		"title": "Get a Facebook video or reel from its link",
		"description": "Get one Facebook video or reel from its link: text, author, date, duration, video file, thumbnail, reaction, comment and share counts, and the audio it uses. Facebook does not show a view count on a video, so play counts come only from the profile videos and profile reels lists. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-video",
		"fields": [
			{
				"name": "url",
				"description": "Link to the video or reel, e.g. \"https://www.facebook.com/reel/1196498732708107\", a /videos/ or /watch/?v= link, a share link such as \"https://www.facebook.com/share/r/1AbCdEfGhJ/\", a post link that opens a video, or the numeric video ID.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_post_comments",
		"platform": "Facebook",
		"title": "Facebook: Get paginated post comments",
		"description": "List the comments on a Facebook post, top or newest first, with each comment's text, author, date, reaction count and reply count. Page through the comments with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-post-comments",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "Link to the post, e.g. \"https://www.facebook.com/NASA/posts/pfbid0sWE…\", a group post link, a share link such as \"https://www.facebook.com/share/p/1DnHdkn7c7/\", or a permalink.php or story.php link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Comment order: \"top\" (every comment, in Facebook's ranking) or \"newest\" first. Defaults to \"top\".",
				"required": false,
				"defaultLabel": "top",
				"type": "enum",
				"options": [
					"top",
					"newest"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_comment_replies",
		"platform": "Facebook",
		"title": "Facebook: Get paginated comment replies",
		"description": "List the direct replies to a comment on a Facebook post, oldest first, with each reply's text, author, date and reaction count. Page through the replies with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-comment-replies",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "Link to the post, e.g. \"https://www.facebook.com/NASA/posts/pfbid0sWE…\", a group post link, a share link such as \"https://www.facebook.com/share/p/1DnHdkn7c7/\", or a permalink.php or story.php link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "commentId",
				"description": "Numeric ID of the comment whose replies to list, as returned by the post comments endpoint.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_post_reactions",
		"platform": "Facebook",
		"title": "Facebook: Get paginated post reactions",
		"description": "List the people and Pages who reacted to a Facebook post, with each one's profile link, picture and reaction. On posts by Pages and public figures Facebook shows only how many people reacted of each kind, which the post endpoint returns, and this endpoint answers 403. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-post-reactions",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "url",
				"description": "Link to the post, e.g. \"https://www.facebook.com/NASA/posts/pfbid0sWE…\", a group post link, a share link such as \"https://www.facebook.com/share/p/1DnHdkn7c7/\", or a permalink.php or story.php link.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_group",
		"platform": "Facebook",
		"title": "Get a Facebook group",
		"description": "Get a Facebook group's details from its link, username or numeric ID: name, description, privacy, visibility, member count, posts in the last day and month, creation date, admins, rules and cover photo. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-group",
		"fields": [
			{
				"name": "group",
				"description": "The group: its link, username or numeric ID, e.g. \"https://www.facebook.com/groups/3267540656602272\" or \"3267540656602272\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_group_posts",
		"platform": "Facebook",
		"title": "Facebook: Get paginated group posts",
		"description": "List the posts of a public Facebook group by top, newest or recent activity. Each post includes its text, author, date, photos and videos, shared link or post, reactions by type, and comment and share counts. Page through the posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-group-posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "group",
				"description": "The group: its link, username or numeric ID, e.g. \"https://www.facebook.com/groups/3267540656602272\" or \"3267540656602272\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "sort",
				"description": "Post order: \"top\" (most relevant first), \"new\" (newest posts first) or \"activity\" (most recent activity first). Defaults to \"top\".",
				"required": false,
				"defaultLabel": "top",
				"type": "enum",
				"options": [
					"top",
					"new",
					"activity"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–3). Defaults to 3.",
				"required": false,
				"defaultLabel": "3",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_group_events",
		"platform": "Facebook",
		"title": "List the events of a Facebook group",
		"description": "List the upcoming or past events of a Facebook group, with each event's name, date, creator, cover image and canceled state. Page through the events with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-group-events",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "group",
				"description": "The group: its link, username or numeric ID, e.g. \"https://www.facebook.com/groups/3267540656602272\" or \"3267540656602272\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "timeframe",
				"description": "Which events to list: \"upcoming\" or \"past\". Defaults to \"upcoming\".",
				"required": false,
				"defaultLabel": "upcoming",
				"type": "enum",
				"options": [
					"upcoming",
					"past"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_group_members",
		"platform": "Facebook",
		"title": "Facebook: Get paginated group members",
		"description": "List the members of a Facebook group, newest members first, or its admins and moderators, with each member's profile link, picture, verified badge, bio line, category, follower count, group badges and when they joined. For a private group Facebook shows people outside it only a few members. Page through the list with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-group-members",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "group",
				"description": "The group: its link, username or numeric ID, e.g. \"https://www.facebook.com/groups/3267540656602272\" or \"3267540656602272\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "section",
				"description": "Which list to return: \"members\" (everyone, newest members first) or \"admins\" (admins and moderators). Defaults to \"members\".",
				"required": false,
				"defaultLabel": "members",
				"type": "enum",
				"options": [
					"members",
					"admins"
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_event",
		"platform": "Facebook",
		"title": "Get a Facebook event",
		"description": "Get a Facebook event from its link or ID: name, description, start and end time, venue with address and coordinates, city, hosts, categories, ticket link, cover image and going and interested counts. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-event",
		"fields": [
			{
				"name": "event",
				"description": "The event: its link or numeric ID, e.g. \"https://www.facebook.com/events/1476422713848230/\" or \"1476422713848230\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_events_by_location",
		"platform": "Facebook",
		"title": "List Facebook events in a city",
		"description": "List the events Facebook suggests in a city, with each event's name, start time, venue, attendance and cover image. Find the city's `locationId` with the location search. Page through the events with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-events-by-location",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "locationId",
				"description": "Numeric ID of the city, as returned by the location search, e.g. \"106224666074625\" for Austin, Texas.",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–12). Defaults to 12.",
				"required": false,
				"defaultLabel": "12",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_posts",
		"platform": "Facebook",
		"title": "Search Facebook posts",
		"description": "Search public Facebook posts by keyword. Each result includes the post's text, author, date, photos and videos, link, reactions, comments and shares. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/posts",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"electric bikes\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "sortBy",
				"description": "Order of the results: most relevant first (\"relevance\") or recent first (\"recent\"). Facebook orders \"recent\" roughly rather than strictly by date. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"recent"
				]
			},
			{
				"name": "startDate",
				"description": "Only return results posted on or after this date (YYYY-MM-DD), e.g. \"2026-01-01\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "endDate",
				"description": "Only return results posted on or before this date (YYYY-MM-DD), e.g. \"2026-03-31\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "authorId",
				"description": "Only return posts by this person or Page: their numeric Facebook ID, e.g. the `author.id` of a result.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "locationId",
				"description": "Only return posts tagged at this place: its numeric ID, as returned by the location search, e.g. \"106224666074625\" for Austin, Texas.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_people",
		"platform": "Facebook",
		"title": "Search Facebook people",
		"description": "Search Facebook for people by name or keyword, with each person's profile link, picture and the summary line Facebook shows under the name. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/people",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"electric bikes\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "locationId",
				"description": "Only return people who live in this city: its numeric ID, as returned by the location search, e.g. \"106224666074625\" for Austin, Texas.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "employerId",
				"description": "Only return people who work at this company: the numeric ID of its Page, e.g. the `id` of a Page search result.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "schoolId",
				"description": "Only return people who studied at this school: the numeric ID of its Page, e.g. the `id` of a Page search result.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_pages",
		"platform": "Facebook",
		"title": "Search Facebook Pages",
		"description": "Search Facebook Pages by keyword, with each Page's link, picture and the summary line Facebook shows, such as its category, followers, rating and address. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/pages",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"electric bikes\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "category",
				"description": "Only return Pages in this category: \"local_business\" (local business or place), \"company\" (company, organization or institution), \"brand\" (brand or product), \"public_figure\" (artist, band or public figure), \"entertainment\" or \"cause\" (cause or community).",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"local_business",
					"company",
					"brand",
					"public_figure",
					"entertainment",
					"cause"
				]
			},
			{
				"name": "locationId",
				"description": "Only return Pages in this city: its numeric ID, as returned by the location search, e.g. \"106224666074625\" for Austin, Texas.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_groups",
		"platform": "Facebook",
		"title": "Search Facebook groups",
		"description": "Search Facebook groups by keyword, with each group's link, picture and the summary line Facebook shows, such as its privacy, member count and posts per day. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/groups",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"electric bikes\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "locationId",
				"description": "Only return groups in this city: its numeric ID, as returned by the location search, e.g. \"106224666074625\" for Austin, Texas.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "publicOnly",
				"description": "Only return public groups. Defaults to false.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_videos",
		"platform": "Facebook",
		"title": "Search Facebook videos",
		"description": "Search Facebook videos and reels by keyword, with each video's title, owner, duration, thumbnail, video file, date, reactions, comments and shares. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/videos",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"electric bikes\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "sortBy",
				"description": "Order of the results: most relevant first (\"relevance\") or recent first (\"recent\"). Facebook orders \"recent\" roughly rather than strictly by date. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"relevance",
					"recent"
				]
			},
			{
				"name": "startDate",
				"description": "Only return results posted on or after this date (YYYY-MM-DD), e.g. \"2026-01-01\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "endDate",
				"description": "Only return results posted on or before this date (YYYY-MM-DD), e.g. \"2026-03-31\".",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "date"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_hashtag",
		"platform": "Facebook",
		"title": "Search a Facebook hashtag",
		"description": "List the public posts on a Facebook hashtag page, as Facebook ranks them, with their text, author, date, media, reactions, comment and share counts. Page through the posts with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/hashtag",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "hashtag",
				"description": "The hashtag, with or without \"#\", e.g. \"travel\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "count",
				"description": "Number of results to return (1–8). Defaults to 8.",
				"required": false,
				"defaultLabel": "8",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_locations",
		"platform": "Facebook",
		"title": "Search Facebook locations",
		"description": "Find cities and areas by name, with the ID that lists their events and the latitude and longitude that search their Marketplace, plus country and time zone. This list is not paginated: one request returns up to 8 places, best match first. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/locations",
		"fields": [
			{
				"name": "query",
				"description": "Name of the city or area to find, e.g. \"Austin\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_search_marketplace",
		"platform": "Facebook",
		"title": "Search Facebook Marketplace",
		"description": "Search Facebook Marketplace listings around a location by keyword, category or both, optionally within a price range. Each listing includes its title, price, original price, city, photo, seller, date, sold state and delivery options. Page through the results with `cursor`. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/search/marketplace",
		"fields": [
			{
				"name": "cursor",
				"description": "The previous response's `nextCursor`, to fetch the next page. Omit it for the first page.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "query",
				"description": "What to search for, e.g. \"road bike\". Leave it out to list every listing in `category`.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "category",
				"description": "Only list items in this Marketplace category: its name as in a Marketplace category link, or its numeric `categoryId` from a listing. Names include \"vehicles\", \"propertyrentals\", \"propertyforsale\", \"electronics\", \"apparel\", \"home\", \"garden\", \"hobbies\", \"entertainment\", \"family\", \"classifieds\", \"instruments\", \"pets\", \"sports\", \"toys\" and \"free\". Required when `query` is left out.",
				"required": false,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "latitude",
				"description": "Latitude of the place to search around, e.g. 40.7142.",
				"required": true,
				"defaultLabel": null,
				"type": "number",
				"integer": false
			},
			{
				"name": "longitude",
				"description": "Longitude of the place to search around, e.g. -74.0064.",
				"required": true,
				"defaultLabel": null,
				"type": "number",
				"integer": false
			},
			{
				"name": "radiusKm",
				"description": "Search radius in kilometers (1–500). Defaults to 65. Facebook shows listings inside it first and can add listings from farther away when few nearby listings match.",
				"required": false,
				"defaultLabel": "65",
				"type": "number",
				"integer": true
			},
			{
				"name": "minPrice",
				"description": "Lowest price, in the local currency.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "maxPrice",
				"description": "Highest price, in the local currency.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "sort",
				"description": "Order of the listings: \"relevance\", \"newest\" first, \"price_low\" or \"price_high\" first, or \"nearest\" first. Defaults to \"relevance\".",
				"required": false,
				"defaultLabel": "relevance",
				"type": "enum",
				"options": [
					"relevance",
					"newest",
					"price_low",
					"price_high",
					"nearest"
				]
			},
			{
				"name": "condition",
				"description": "Only items in these conditions: \"new\", \"used_like_new\", \"used_good\" or \"used_fair\", e.g. [\"new\", \"used_like_new\"].",
				"required": false,
				"defaultLabel": null,
				"type": "stringArray"
			},
			{
				"name": "listedWithinDays",
				"description": "Only listings posted in the last this many days (1–30), e.g. 7.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "delivery",
				"description": "Only items offered for \"local_pickup\" or for \"shipping\".",
				"required": false,
				"defaultLabel": null,
				"type": "enum",
				"options": [
					"local_pickup",
					"shipping"
				]
			},
			{
				"name": "availability",
				"description": "\"available\" listings, or ones already \"sold\". Defaults to \"available\".",
				"required": false,
				"defaultLabel": "available",
				"type": "enum",
				"options": [
					"available",
					"sold"
				]
			},
			{
				"name": "vehicle",
				"description": "Vehicle filters. They only match vehicle listings, so use them with `category` \"vehicles\" or a vehicle `query`.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "make",
						"description": "Make: its name or numeric ID, e.g. \"Honda\" or \"Mercedes-Benz\". It matches listings whose seller picked the make from Marketplace's list; add the make to `query` to also find listings where the seller typed it in.",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					},
					{
						"name": "model",
						"description": "Model of `make`: its name or numeric ID, e.g. \"Civic\". Needs `make`.",
						"required": false,
						"defaultLabel": null,
						"type": "string",
						"input": "text"
					},
					{
						"name": "minYear",
						"description": "Oldest model year, e.g. 2015.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "maxYear",
						"description": "Newest model year, e.g. 2020.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "minMileage",
						"description": "Lowest odometer reading, in miles or kilometers as the country uses.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "maxMileage",
						"description": "Highest odometer reading, in miles or kilometers as the country uses, e.g. 100000.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "transmission",
						"description": "Transmission: \"automatic\" or \"manual\".",
						"required": false,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"automatic",
							"manual"
						]
					},
					{
						"name": "sellerType",
						"description": "Who sells it: a \"private\" seller or a \"dealership\".",
						"required": false,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"private",
							"dealership"
						]
					}
				]
			},
			{
				"name": "rental",
				"description": "Rental filters. Use them with `category` \"propertyrentals\" and no `query`; `condition`, `listedWithinDays`, `delivery`, `availability` and `vehicle` do not apply to rentals.",
				"required": false,
				"defaultLabel": null,
				"type": "object",
				"fields": [
					{
						"name": "minBedrooms",
						"description": "Fewest bedrooms, e.g. 2.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "maxBedrooms",
						"description": "Most bedrooms, e.g. 3.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "minBathrooms",
						"description": "Fewest bathrooms, in steps of 0.5, e.g. 1.5.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": false
					},
					{
						"name": "propertyType",
						"description": "Kind of place: \"apartment\" (apartment or condo), \"house\" or \"townhouse\".",
						"required": false,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"apartment",
							"house",
							"townhouse"
						]
					},
					{
						"name": "minSize",
						"description": "Smallest floor area, in square feet or square meters as the country uses.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "maxSize",
						"description": "Largest floor area, in square feet or square meters as the country uses.",
						"required": false,
						"defaultLabel": null,
						"type": "number",
						"integer": true
					},
					{
						"name": "pets",
						"description": "Only places that allow these pets, e.g. [\"dogs\"].",
						"required": false,
						"defaultLabel": null,
						"type": "stringArray"
					},
					{
						"name": "furnished",
						"description": "true to list only furnished places.",
						"required": false,
						"defaultLabel": null,
						"type": "boolean"
					},
					{
						"name": "privateRoom",
						"description": "true to list only private rooms.",
						"required": false,
						"defaultLabel": null,
						"type": "boolean"
					},
					{
						"name": "bathroomType",
						"description": "For private rooms, whether the bathroom is \"private\" or \"shared\".",
						"required": false,
						"defaultLabel": null,
						"type": "enum",
						"options": [
							"private",
							"shared"
						]
					},
					{
						"name": "individualsOnly",
						"description": "true to list only places offered by individuals, not businesses.",
						"required": false,
						"defaultLabel": null,
						"type": "boolean"
					}
				]
			},
			{
				"name": "count",
				"description": "Number of results to return (1–10). Defaults to 10.",
				"required": false,
				"defaultLabel": "10",
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "facebook_get_marketplace_item",
		"platform": "Facebook",
		"title": "Get a Facebook Marketplace listing",
		"description": "Get a Facebook Marketplace listing from its link or ID: title, description, price and currency, condition and other details, every photo, location, seller, status and delivery options. Costs 1 credit per request.",
		"method": "POST",
		"path": "/facebook/get-marketplace-item",
		"fields": [
			{
				"name": "item",
				"description": "The listing: its link or numeric ID, e.g. \"https://www.facebook.com/marketplace/item/1649700810182946/\" or \"1649700810182946\".",
				"required": true,
				"defaultLabel": null,
				"type": "string",
				"input": "text"
			},
			{
				"name": "cacheMaxAgeHours",
				"description": "Accept a cached result up to this many hours old, at no cost; its `cachedAt` says when it was fetched. Without one that recent, fresh data is fetched at the normal price. Leave it out to always get fresh data, e.g. 24.",
				"required": false,
				"defaultLabel": null,
				"type": "number",
				"integer": true
			},
			{
				"name": "cacheOnly",
				"description": "Return only a cached result, never fresh data. With `cacheMaxAgeHours`, only one that recent; without it, the latest of any age. Responds 404, at no cost, when there is none, e.g. true.",
				"required": false,
				"defaultLabel": null,
				"type": "boolean"
			}
		]
	},
	{
		"id": "billing_get_info",
		"platform": "Bridgly",
		"title": "Get Bridgly credit balance",
		"description": "Get the current credit balance and billing settings of the connected Bridgly account. Free: it uses no credits.",
		"method": "GET",
		"path": "/billing",
		"fields": []
	}
];
