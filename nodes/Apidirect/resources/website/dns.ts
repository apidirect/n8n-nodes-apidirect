// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const websiteDnsFields: INodeProperties[] = [
	{
		displayName: "Domain",
		name: "domain",
		type: "string",
		default: "",
		description: "Domain, subdomain, URL or email address (e.g. `github.com` or `docs.github.com`)",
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
				operation: ["dns"],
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
				operation: ["dns"],
			},
		},
		options: [
			{
				displayName: "Types",
				name: "types",
				type: "string",
				default: "A,AAAA,MX,TXT,NS,CNAME,SOA,CAA",
				description: "DNS record types to return, comma-separated: A, AAAA, MX, TXT, NS, CNAME, SOA, CAA, PTR, SRV, DS, DNSKEY, TLSA (default: A,AAAA,MX,TXT,NS,CNAME,SOA,CAA)",
				routing: {
					send: {
						type: "query",
						property: "types",
					},
				},
			},
		],
	},
];
