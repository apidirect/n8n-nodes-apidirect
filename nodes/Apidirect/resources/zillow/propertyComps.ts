// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowPropertyCompsFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Zillow property URL or property ID (e.g. `29403239`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertyComps"],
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
				resource: ["zillow"],
				operation: ["propertyComps"],
			},
		},
		options: [
			{
				displayName: "Radius Deg",
				name: "radiusDeg",
				type: "number",
				default: 0.03,
				description: "Search radius around the property in degrees of latitude and longitude (`0.03` is about 2 miles) (default: 0.03)",
				routing: {
					send: {
						type: "query",
						property: "radius_deg",
					},
				},
			},
		],
	},
];
