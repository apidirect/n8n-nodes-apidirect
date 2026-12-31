// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const zillowPropertiesNewFields: INodeProperties[] = [
	{
		displayName: "Additional Fields",
		name: "additionalFields",
		type: "collection",
		placeholder: "Add Field",
		default: {
		},
		displayOptions: {
			show: {
				resource: ["zillow"],
				operation: ["propertiesNew"],
			},
		},
		options: [
			{
				displayName: "Category",
				name: "category",
				type: "options",
				options: [
					{
						name: "Auction",
						value: "auction",
					},
					{
						name: "For Rent",
						value: "for_rent",
					},
					{
						name: "For Sale",
						value: "for_sale",
					},
					{
						name: "For Sale By Owner",
						value: "for_sale_by_owner",
					},
					{
						name: "New Construction",
						value: "new_construction",
					},
					{
						name: "Other",
						value: "other",
					},
					{
						name: "Pending",
						value: "pending",
					},
					{
						name: "Sold",
						value: "sold",
					},
				],
				default: "for_sale",
				description: "Listing category: for_sale (default), sold, for_rent, new_construction, for_sale_by_owner, auction, pending, other",
				routing: {
					send: {
						type: "query",
						property: "category",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "options",
				options: [
					{
						name: "Ca",
						value: "ca",
					},
					{
						name: "Default",
						value: "",
					},
					{
						name: "Us",
						value: "us",
					},
				],
				default: "",
				description: "Country of the listings: us, ca",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Page",
				name: "page",
				type: "number",
				default: 1,
				description: "Page number, 1-50 (default: 1). Each page returns up to 1000 results.",
				routing: {
					send: {
						type: "query",
						property: "page",
					},
				},
			},
			{
				displayName: "Start Date",
				name: "startDate",
				type: "string",
				default: "",
				description: "Only return listings changed after this time, as `YYYY-MM-DD` or an ISO 8601 time",
				routing: {
					send: {
						type: "query",
						property: "start_date",
					},
				},
			},
			{
				displayName: "State",
				name: "state",
				type: "string",
				default: "",
				description: "2-letter state or province code (e.g. `TX`)",
				routing: {
					send: {
						type: "query",
						property: "state",
					},
				},
			},
			{
				displayName: "Zipcode",
				name: "zipcode",
				type: "string",
				default: "",
				description: "ZIP code or its first digits (e.g. `787`)",
				routing: {
					send: {
						type: "query",
						property: "zipcode",
					},
				},
			},
		],
	},
];
