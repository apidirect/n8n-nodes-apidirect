// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const producthuntCollectionFields: INodeProperties[] = [
	{
		displayName: "Username",
		name: "username",
		type: "string",
		default: "",
		description: "Username of the collection's owner, with or without @. Provide exactly one of: Username.",
		routing: {
			send: {
				type: "query",
				property: "username",
			},
		},
		displayOptions: {
			show: {
				resource: ["producthunt"],
				operation: ["collection"],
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
				resource: ["producthunt"],
				operation: ["collection"],
			},
		},
		options: [
			{
				displayName: "Collection Slug",
				name: "collectionSlug",
				type: "string",
				default: "",
				description: "Collection slug, the last part of the collection path",
				routing: {
					send: {
						type: "query",
						property: "collection_slug",
					},
				},
			},
			{
				displayName: "Path",
				name: "path",
				type: "string",
				default: "",
				description: "Collection path, as returned by Collections (e.g. /@rrhoover/collections/_-_)",
				routing: {
					send: {
						type: "query",
						property: "path",
					},
				},
			},
		],
	},
];
