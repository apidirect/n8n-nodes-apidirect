// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { producthuntCategoriesFields } from './categories';
import { producthuntCategoryProductsFields } from './categoryProducts';
import { producthuntCollectionFields } from './collection';
import { producthuntCollectionsFields } from './collections';
import { producthuntDiscussionFields } from './discussion';
import { producthuntDiscussionsFields } from './discussions';
import { producthuntPostFields } from './post';
import { producthuntPostsFields } from './posts';
import { producthuntProductReviewsFields } from './productReviews';
import { producthuntProductsFields } from './products';
import { producthuntTopicPostsFields } from './topicPosts';
import { producthuntTopicsFields } from './topics';
import { producthuntUserFields } from './user';
import { producthuntUsersFields } from './users';

export const producthuntDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["producthunt"],
			},
		},
		options: [
			{
				name: "Categories",
				value: "categories",
				action: "Get categories",
				description: "List Product Hunt product categories ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/categories",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "categories",
								},
							},
						],
					},
				},
			},
			{
				name: "Category Products",
				value: "categoryProducts",
				action: "Get category products",
				description: "Get the products in a Product Hunt category by its slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/category/products",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
								},
							},
						],
					},
				},
			},
			{
				name: "Collection Details",
				value: "collection",
				action: "Get collection details",
				description: "Get a Product Hunt collection by path, or by username and collection slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/collection",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "products",
								},
							},
						],
					},
				},
			},
			{
				name: "Collections",
				value: "collections",
				action: "Get collections",
				description: "List Product Hunt collections, curated lists of products ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/collections",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "collections",
								},
							},
						],
					},
				},
			},
			{
				name: "Discussion Details",
				value: "discussion",
				action: "Get discussion details",
				description: "Get a Product Hunt discussion thread by slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/discussion",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "comments",
								},
							},
						],
					},
				},
			},
			{
				name: "Discussions",
				value: "discussions",
				action: "Get discussions",
				description: "Get Product Hunt discussion threads, popular or newest first ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/discussions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "threads",
								},
							},
						],
					},
				},
			},
			{
				name: "Post Details",
				value: "post",
				action: "Get post details",
				description: "Get a Product Hunt launch and its product by product or launch slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/post",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "topics",
								},
							},
						],
					},
				},
			},
			{
				name: "Posts",
				value: "posts",
				action: "Get posts",
				description: "Get Product Hunt's daily, weekly, monthly or yearly leaderboard for any date ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/posts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Reviews",
				value: "productReviews",
				action: "Get product reviews",
				description: "Get a Product Hunt product's reviews by its slug ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/product/reviews",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "rating_breakdown",
								},
							},
						],
					},
				},
			},
			{
				name: "Product Search",
				value: "products",
				action: "Get product search",
				description: "Search Product Hunt products by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/products",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "products",
								},
							},
						],
					},
				},
			},
			{
				name: "Topic Posts",
				value: "topicPosts",
				action: "Get topic posts",
				description: "Get the launches in a Product Hunt topic by its slug ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/topic/posts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
								},
							},
						],
					},
				},
			},
			{
				name: "Topics",
				value: "topics",
				action: "Get topics",
				description: "List Product Hunt topics ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/topics",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "topics",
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
				description: "Get a Product Hunt user's profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/user",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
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
				description: "Search Product Hunt users by keyword ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/producthunt/users",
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
		],
		default: "categories",
	},
	...producthuntCategoriesFields,
	...producthuntCategoryProductsFields,
	...producthuntCollectionFields,
	...producthuntCollectionsFields,
	...producthuntDiscussionFields,
	...producthuntDiscussionsFields,
	...producthuntPostFields,
	...producthuntPostsFields,
	...producthuntProductReviewsFields,
	...producthuntProductsFields,
	...producthuntTopicPostsFields,
	...producthuntTopicsFields,
	...producthuntUserFields,
	...producthuntUsersFields,
];
