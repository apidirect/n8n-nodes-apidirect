// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const shopifyStoreContactsFields: INodeProperties[] = [
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Store domain (e.g. `allbirds.com`)",
		routing: {
			send: {
				type: "query",
				property: "domain",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["shopify"],
				operation: ["storeContacts"],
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
				resource: ["shopify"],
				operation: ["storeContacts"],
			},
		},
		options: [
			{
				displayName: "Include Policies",
				name: "includePolicies",
				type: "boolean",
				default: false,
				description: "Whether to include the text of the store's policy pages",
				routing: {
					send: {
						type: "query",
						property: "include_policies",
					},
				},
			},
		],
	},
];
