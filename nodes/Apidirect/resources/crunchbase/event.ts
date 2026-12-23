// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseEventFields: INodeProperties[] = [
	{
		displayName: "Event",
		name: "event",
		type: "string",
		default: "",
		description: "Event permalink (e.g. africa-mice-summit-2026), UUID, Crunchbase URL or name",
		routing: {
			send: {
				type: "query",
				property: "event",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["event"],
			},
		},
	},
];
