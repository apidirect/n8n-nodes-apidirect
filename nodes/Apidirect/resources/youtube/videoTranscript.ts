// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const youtubeVideoTranscriptFields: INodeProperties[] = [
	{
		displayName: "URL",
		name: "url",
		type: "string",
		default: "",
		description: "YouTube video URL or 11-character video ID (e.g. `8jPQjjsBbIc`)",
		routing: {
			send: {
				type: "query",
				property: "url",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["youtube"],
				operation: ["videoTranscript"],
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
				resource: ["youtube"],
				operation: ["videoTranscript"],
			},
		},
		options: [
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "",
				description: "Preferred transcript language, as a language code (e.g. `en`, `de`, `ja`)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
		],
	},
];
