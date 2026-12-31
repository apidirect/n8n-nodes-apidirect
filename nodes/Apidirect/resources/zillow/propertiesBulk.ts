// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowPropertiesBulkFields: INodeProperties[] = [
	{
		displayName: "Zpids",
		name: "zpids",
		type: "string",
		default: "",
		description: "Up to 25 property IDs (zpids) or property URLs, comma-separated (e.g. `29506918,29403239`)",
		routing: {
			send: {
				type: "query",
				property: "zpids",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesBulk"],
			},
		},
	},
];
