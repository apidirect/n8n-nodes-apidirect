// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { mediumArticleContentFields } from './articleContent';
import { mediumArticleFields } from './article';
import { mediumArticleResponsesFields } from './articleResponses';
import { mediumArticlesFields } from './articles';
import { mediumListFields } from './list';
import { mediumPublicationArticlesFields } from './publicationArticles';
import { mediumPublicationFields } from './publication';
import { mediumPublicationsFields } from './publications';
import { mediumTagArticlesFields } from './tagArticles';
import { mediumTagsFields } from './tags';
import { mediumUserArticlesFields } from './userArticles';
import { mediumUserFollowersFields } from './userFollowers';
import { mediumUserFollowingFields } from './userFollowing';
import { mediumUserFields } from './user';
import { mediumUsersFields } from './users';
import { mediumUserTopArticlesFields } from './userTopArticles';

export const mediumDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["medium"],
			},
		},
		options: [
			{
				name: "Article Content",
				value: "articleContent",
				action: "Get article content",
				description: "Get the full text of a Medium article by URL or ID, as markdown, HTML or plain text ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/article/content",
					},
				},
			},
			{
				name: "Article Details",
				value: "article",
				action: "Get article details",
				description: "Get a Medium article's details by URL or ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/article",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "article",
								},
							},
						],
					},
				},
			},
			{
				name: "Article Responses",
				value: "articleResponses",
				action: "Get article responses",
				description: "Get the responses to a Medium article by URL or ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/article/responses",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "responses",
								},
							},
						],
					},
				},
			},
			{
				name: "Article Search",
				value: "articles",
				action: "Get article search",
				description: "Search Medium articles by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/articles",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "List Details",
				value: "list",
				action: "Get list details",
				description: "Get a Medium list by its ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/list",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "Publication Articles",
				value: "publicationArticles",
				action: "Get publication articles",
				description: "Get a Medium publication's articles by slug, newest first ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/publication/articles",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "Publication Details",
				value: "publication",
				action: "Get publication details",
				description: "Get a Medium publication's details by slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/publication",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "publication",
								},
							},
						],
					},
				},
			},
			{
				name: "Publication Search",
				value: "publications",
				action: "Get publication search",
				description: "Search Medium publications by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/publications",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "publications",
								},
							},
						],
					},
				},
			},
			{
				name: "Tag Articles",
				value: "tagArticles",
				action: "Get tag articles",
				description: "Get the latest Medium articles under a tag, newest first ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/tag/articles",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "Tag Search",
				value: "tags",
				action: "Get tag search",
				description: "Search Medium tags by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/tags",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "tags",
								},
							},
						],
					},
				},
			},
			{
				name: "User Articles",
				value: "userArticles",
				action: "Get user articles",
				description: "Get a Medium user's articles by username, newest first ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/user/articles",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "User Followers",
				value: "userFollowers",
				action: "Get user followers",
				description: "Get the followers of a Medium user by username ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/user/followers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "followers",
								},
							},
						],
					},
				},
			},
			{
				name: "User Following",
				value: "userFollowing",
				action: "Get user following",
				description: "Get the users a Medium user follows, by username ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/user/following",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "following",
								},
							},
						],
					},
				},
			},
			{
				name: "User Profile",
				value: "user",
				action: "Get user profile",
				description: "Get a Medium user's profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/user",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "user",
								},
							},
						],
					},
				},
			},
			{
				name: "User Search",
				value: "users",
				action: "Get user search",
				description: "Search Medium users by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/users",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "users",
								},
							},
						],
					},
				},
			},
			{
				name: "User Top Articles",
				value: "userTopArticles",
				action: "Get user top articles",
				description: "Get a Medium user's top articles by username, sorted by claps ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/medium/user/top-articles",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
		],
		default: "articleContent",
	},
	...mediumArticleContentFields,
	...mediumArticleFields,
	...mediumArticleResponsesFields,
	...mediumArticlesFields,
	...mediumListFields,
	...mediumPublicationArticlesFields,
	...mediumPublicationFields,
	...mediumPublicationsFields,
	...mediumTagArticlesFields,
	...mediumTagsFields,
	...mediumUserArticlesFields,
	...mediumUserFollowersFields,
	...mediumUserFollowingFields,
	...mediumUserFields,
	...mediumUsersFields,
	...mediumUserTopArticlesFields,
];
