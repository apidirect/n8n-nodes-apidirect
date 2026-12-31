// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const douyinUserFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "Douyin profile URL or sec_uid (e.g. `MS4wLjABAAAAbmPi7D_jA3RTRXdvcraKs7o6R7iKW6L892ZB8iX91yUKv6hjhLPI_z8Hcr_1LPN_`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["douyin"],
				operation: ["user"],
			},
		},
	},
];
