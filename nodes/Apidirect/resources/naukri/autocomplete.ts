// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const naukriAutocompleteFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Text to complete (e.g. `bang`)",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["naukri"],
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
				resource: ["naukri"],
				operation: ["autocomplete"],
			},
		},
		options: [
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "Company",
						value: "company",
					},
					{
						name: "Designation",
						value: "designation",
					},
					{
						name: "Location",
						value: "location",
					},
					{
						name: "Skill",
						value: "skill",
					},
				],
				default: "location",
				description: "What to suggest: location (default), skill, designation, company",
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
