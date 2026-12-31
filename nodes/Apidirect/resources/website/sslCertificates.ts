// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteSslCertificatesFields: INodeProperties[] = [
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
				operation: ["sslCertificates"],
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
				operation: ["sslCertificates"],
			},
		},
		options: [
			{
				displayName: "Deep",
				name: "deep",
				type: "boolean",
				default: false,
				description: "Whether to search the domain's full certificate history, expired certificates included",
				routing: {
					send: {
						type: "query",
						property: "deep",
					},
				},
			},
		],
	},
];
