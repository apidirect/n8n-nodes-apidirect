// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleadsAdFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Ads Transparency Center ad URL or creative ID (e.g. `CR04967699671523786753`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["googleads"],
				operation: ["ad"],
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
				resource: ["googleads"],
				operation: ["ad"],
			},
		},
		options: [
			{
				displayName: "Advertiser ID",
				name: "advertiserId",
				type: "string",
				default: "",
				description: "ID of the advertiser that runs the ad, to look the ad up under that advertiser (e.g. `AR16735076323512287233`)",
				routing: {
					send: {
						type: "query",
						property: "advertiser_id",
					},
				},
			},
		],
	},
];
