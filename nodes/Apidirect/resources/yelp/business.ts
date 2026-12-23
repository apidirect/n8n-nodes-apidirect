// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessFields: INodeProperties[] = [
	{
		displayName: "Business ID",
		name: "businessId",
		type: "string",
		default: "",
		description: "Yelp business ID (e.g. `mSMZJj2pFvttWLpcDmgrEA`)",
		routing: {
			send: {
				type: "query",
				property: "business_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["business"],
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
				resource: ["yelp"],
				operation: ["business"],
			},
		},
		options: [
			{
				displayName: "Include Contacts",
				name: "includeContacts",
				type: "boolean",
				default: false,
				description: "Whether to add email addresses, phone numbers and social profiles from the business's own website",
				routing: {
					send: {
						type: "query",
						property: "include_contacts",
					},
				},
			},
		],
	},
];
