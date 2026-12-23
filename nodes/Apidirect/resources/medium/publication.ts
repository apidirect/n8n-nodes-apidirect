// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const mediumPublicationFields: INodeProperties[] = [
	{
		displayName: "Slug",
		name: "slug",
		type: "string",
		default: "",
		description: "Publication slug (e.g. towards-data-science)",
		routing: {
			send: {
				type: "query",
				property: "slug",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["medium"],
				operation: ["publication"],
			},
		},
	},
];
