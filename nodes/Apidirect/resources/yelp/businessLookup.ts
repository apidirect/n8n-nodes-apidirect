// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const yelpBusinessLookupFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Yelp business page URL (e.g. `https://www.yelp.com/biz/tonys-pizza-napoletana-san-francisco`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["yelp"],
				operation: ["businessLookup"],
			},
		},
	},
];
