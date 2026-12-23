// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntPostFields: INodeProperties[] = [
	{
		displayName: "Slug",
		name: "slug",
		type: "string",
		default: "",
		description: "Product slug (as in producthunt.com/products/&lt;slug&gt;) or launch slug (as in producthunt.com/posts/&lt;slug&gt;)",
		routing: {
			send: {
				type: "query",
				property: "slug",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["post"],
			},
		},
	},
];
