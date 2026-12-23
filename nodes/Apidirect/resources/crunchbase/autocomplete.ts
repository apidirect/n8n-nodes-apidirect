// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const crunchbaseAutocompleteFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Text to complete (e.g. stri or sequoia)",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
				operation: ["autocomplete"],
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
				resource: ["crunchbase"],
				operation: ["autocomplete"],
			},
		},
		options: [
			{
				displayName: "Match",
				name: "match",
				type: "options",
				options: [
					{
						name: "Contains",
						value: "contains",
					},
					{
						name: "Starts",
						value: "starts",
					},
				],
				default: "starts",
				description: "Whether query matches the start of the name, or a whole word anywhere in the name: starts (default), contains",
				routing: {
					send: {
						type: "query",
						property: "match",
					},
				},
			},
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "Acquisition",
						value: "acquisition",
					},
					{
						name: "Category",
						value: "category",
					},
					{
						name: "Category Group",
						value: "category_group",
					},
					{
						name: "Company",
						value: "company",
					},
					{
						name: "Event",
						value: "event",
					},
					{
						name: "Funding Round",
						value: "funding_round",
					},
					{
						name: "Hub",
						value: "hub",
					},
					{
						name: "Investor",
						value: "investor",
					},
					{
						name: "Location",
						value: "location",
					},
					{
						name: "Person",
						value: "person",
					},
					{
						name: "School",
						value: "school",
					},
				],
				default: "company",
				description: "Kind of record to search: company (default), investor, person, school, event, hub, funding_round, acquisition, category, category_group, location",
				routing: {
					send: {
						type: "query",
						property: "type",
					},
				},
			},
		],
	},
];
