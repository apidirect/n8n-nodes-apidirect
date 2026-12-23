// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const twitchTeamFields: INodeProperties[] = [
	{
		displayName: "Name",
		name: "name",
		type: "string",
		default: "",
		description: "Team name, as in twitch.tv/team/&lt;name&gt; (e.g. tsm)",
		routing: {
			send: {
				type: "query",
				property: "name",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["twitch"],
				operation: ["team"],
			},
		},
	},
];
