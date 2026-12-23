// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntCategoryProductsFields: INodeProperties[] = [
	{
		displayName: "Slug",
		name: "slug",
		type: "string",
		default: "",
		description: "Category slug, as in producthunt.com/categories/&lt;slug&gt;",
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
				operation: ["categoryProducts"],
			},
		},
	},
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["categoryProducts"],
			},
		},
		options: [
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number (default: 1). Each page returns up to 15 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
		],
	},
];
