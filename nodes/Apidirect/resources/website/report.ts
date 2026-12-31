// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteReportFields: INodeProperties[] = [
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Domain, URL or email address (e.g. `github.com`)",
		routing: {
			send: {
				type: "query",
				property: "domain",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["website"],
				operation: ["report"],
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
				resource: ["website"],
				operation: ["report"],
			},
		},
		options: [
			{
				displayName: "Deep",
				name: "deep",
				type: "boolean",
				default: false,
				description: "Whether to search the domain's full certificate history, which finds more subdomains and includes expired certificates",
				routing: {
					send: {
						type: "query",
						property: "deep",
					},
				},
			},
			{
				displayName: "Include Hosting",
				name: "includeHosting",
				type: "boolean",
				default: false,
				description: "Whether to include the hosting details",
				routing: {
					send: {
						type: "query",
						property: "include_hosting",
					},
				},
			},
			{
				displayName: "Include Tech Stack",
				name: "includeTechStack",
				type: "boolean",
				default: false,
				description: "Whether to include the website's tech stack",
				routing: {
					send: {
						type: "query",
						property: "include_tech_stack",
					},
				},
			},
		],
	},
];
