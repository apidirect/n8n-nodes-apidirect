// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { websiteContentBulkFields } from './contentBulk';
import { websiteContactsFields } from './contacts';
import { websiteCrawlFields } from './crawl';
import { websiteDnsFields } from './dns';
import { websiteDnssecFields } from './dnssec';
import { websiteAvailabilityFields } from './availability';
import { websiteReportFields } from './report';
import { websiteHostingFields } from './hosting';
import { websiteContentFields } from './content';
import { websiteReverseDnsFields } from './reverseDns';
import { websiteSslCertificatesFields } from './sslCertificates';
import { websiteStructuredDataFields } from './structuredData';
import { websiteSubdomainsFields } from './subdomains';
import { websiteTechStackFields } from './techStack';
import { websiteTldFields } from './tld';
import { websiteTldsFields } from './tlds';
import { websiteUrlsFields } from './urls';
import { websiteWhoisFields } from './whois';

export const websiteDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["website"],
			},
		},
		options: [
			{
				name: "Bulk Page Content",
				value: "contentBulk",
				action: "Get bulk page content",
				description: "Get the content of up to 10 web pages in one request ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/content/bulk",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "results",
								},
							},
						],
					},
				},
			},
			{
				name: "Contact Details",
				value: "contacts",
				action: "Get contact details",
				description: "Get the contact details on a website: email addresses, phone numbers, postal addresses, social profiles, company legal name, VAT number and registration number, each with the page it was found on ($0.0125 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/contacts",
					},
				},
			},
			{
				name: "Crawl",
				value: "crawl",
				action: "Get crawl",
				description: "Crawl a website from a start page and get the content of up to 25 pages ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/crawl",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "results",
								},
							},
						],
					},
				},
			},
			{
				name: "DNS Records",
				value: "dns",
				action: "Get dns records",
				description: "Get the DNS records of a domain or subdomain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/dns",
					},
				},
			},
			{
				name: "DNSSEC Status",
				value: "dnssec",
				action: "Get dnssec status",
				description: "Check whether a domain is signed with DNSSEC ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/dnssec",
					},
				},
			},
			{
				name: "Domain Availability",
				value: "availability",
				action: "Get domain availability",
				description: "Check whether a domain name is available to register ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/availability",
					},
				},
			},
			{
				name: "Domain Report",
				value: "report",
				action: "Get domain report",
				description: "Get a full report on a domain in one request: WHOIS registration, DNS records, DNSSEC status, SSL certificates and subdomains ($0.0075 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/report",
					},
				},
			},
			{
				name: "Hosting Details",
				value: "hosting",
				action: "Get hosting details",
				description: "Find out where a domain is hosted ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/hosting",
					},
				},
			},
			{
				name: "Page Content",
				value: "content",
				action: "Get page content",
				description: "Get the content of any web page by URL as Markdown, plain text or HTML ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/content",
					},
				},
			},
			{
				name: "Reverse DNS",
				value: "reverseDns",
				action: "Get reverse dns",
				description: "Get the hostname an IP address resolves back to, or the hostname of every IP address a domain resolves to ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/reverse-dns",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "records",
								},
							},
						],
					},
				},
			},
			{
				name: "SSL Certificates",
				value: "sslCertificates",
				action: "Get ssl certificates",
				description: "Get the SSL certificates issued for a domain and its subdomains, newest first ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/ssl-certificates",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "certificates",
								},
							},
						],
					},
				},
			},
			{
				name: "Structured Data",
				value: "structuredData",
				action: "Get structured data",
				description: "Get the structured data on a web page by URL ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/structured-data",
					},
				},
			},
			{
				name: "Subdomains",
				value: "subdomains",
				action: "Get subdomains",
				description: "Find the subdomains of a domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/subdomains",
					},
				},
			},
			{
				name: "Tech Stack",
				value: "techStack",
				action: "Get tech stack",
				description: "Detect the technologies a website uses by domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/tech-stack",
					},
				},
			},
			{
				name: "TLD Details",
				value: "tld",
				action: "Get tld details",
				description: "Get the details of a top-level domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/tld",
					},
				},
			},
			{
				name: "Top-Level Domains",
				value: "tlds",
				action: "Get top level domains",
				description: "Get the list of all top-level domains, or only those that contain a given text ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/tlds",
					},
				},
			},
			{
				name: "URLs",
				value: "urls",
				action: "Get urls",
				description: "List up to 1,000 URLs of a website from its sitemaps and homepage links ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/urls",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "urls",
								},
							},
						],
					},
				},
			},
			{
				name: "WHOIS",
				value: "whois",
				action: "Get whois",
				description: "Get the WHOIS record of a domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/website/whois",
					},
				},
			},
		],
		default: "contentBulk",
	},
	...websiteContentBulkFields,
	...websiteContactsFields,
	...websiteCrawlFields,
	...websiteDnsFields,
	...websiteDnssecFields,
	...websiteAvailabilityFields,
	...websiteReportFields,
	...websiteHostingFields,
	...websiteContentFields,
	...websiteReverseDnsFields,
	...websiteSslCertificatesFields,
	...websiteStructuredDataFields,
	...websiteSubdomainsFields,
	...websiteTechStackFields,
	...websiteTldFields,
	...websiteTldsFields,
	...websiteUrlsFields,
	...websiteWhoisFields,
];
