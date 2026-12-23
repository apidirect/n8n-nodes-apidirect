// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseAcquisitionFields: INodeProperties[] = [
	{
		displayName: "Acquisition",
		name: "acquisition",
		type: "string",
		default: "",
		description: "Acquisition permalink (e.g. airbnb-acquires-gameplanner-ai--303c539e), UUID or Crunchbase URL",
		routing: {
			send: {
				type: "query",
				property: "acquisition",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["acquisition"],
			},
		},
	},
];
