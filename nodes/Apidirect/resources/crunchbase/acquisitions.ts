// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseAcquisitionsFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["acquisitions"],
			},
		},
		options: [
			{
				displayName: "Acquiree",
				name: "acquiree",
				type: "string",
				default: "",
				description: "Acquired company: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "acquiree",
					},
				},
			},
			{
				displayName: "Acquiree Location",
				name: "acquireeLocation",
				type: "string",
				default: "",
				description: "Where the acquired company is: place name, location permalink or UUID",
				routing: {
					send: {
						type: "query",
						property: "acquiree_location",
					},
				},
			},
			{
				displayName: "Acquirer",
				name: "acquirer",
				type: "string",
				default: "",
				description: "Acquiring company: name, permalink, UUID or Crunchbase URL",
				routing: {
					send: {
						type: "query",
						property: "acquirer",
					},
				},
			},
			{
				displayName: "Acquisition Type",
				name: "acquisitionType",
				type: "options",
				options: [
					{
						name: "Acquihire",
						value: "acquihire",
					},
					{
						name: "Acquisition",
						value: "acquisition",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Lbo",
						value: "lbo",
					},
					{
						name: "Management Buyout",
						value: "management_buyout",
					},
					{
						name: "Merge",
						value: "merge",
					},
				],
				default: "",
				description: "Deal type: acquisition, merge, acquihire, lbo, management_buyout",
				routing: {
					send: {
						type: "query",
						property: "acquisition_type",
					},
				},
			},
			{
				displayName: "Announced After",
				name: "announcedAfter",
				type: "string",
				default: "",
				description: "Announced on or after this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "announced_after",
					},
				},
			},
			{
				displayName: "Announced Before",
				name: "announcedBefore",
				type: "string",
				default: "",
				description: "Announced on or before this date (YYYY-MM-DD)",
				routing: {
					send: {
						type: "query",
						property: "announced_before",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-100 (default: 1). Each page returns up to 15 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
