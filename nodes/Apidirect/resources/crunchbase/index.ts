// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { crunchbaseAcquisitionFields } from './acquisition';
import { crunchbaseAcquisitionsFields } from './acquisitions';
import { crunchbaseAutocompleteFields } from './autocomplete';
import { crunchbaseCompanyFields } from './company';
import { crunchbaseCompanyListFields } from './companyList';
import { crunchbaseCompanyLookupFields } from './companyLookup';
import { crunchbaseCompaniesFields } from './companies';
import { crunchbaseEventFields } from './event';
import { crunchbaseEventListFields } from './eventList';
import { crunchbaseEventsFields } from './events';
import { crunchbaseFundFields } from './fund';
import { crunchbaseFundingRoundFields } from './fundingRound';
import { crunchbaseFundingRoundInvestorsFields } from './fundingRoundInvestors';
import { crunchbaseFundingRoundsFields } from './fundingRounds';
import { crunchbaseHubFields } from './hub';
import { crunchbaseHubsFields } from './hubs';
import { crunchbaseInvestorsFields } from './investors';
import { crunchbaseIpoFields } from './ipo';
import { crunchbaseIposFields } from './ipos';
import { crunchbaseNewsFields } from './news';
import { crunchbasePeopleFields } from './people';
import { crunchbasePersonFields } from './person';
import { crunchbasePersonListFields } from './personList';
import { crunchbaseSchoolsFields } from './schools';

export const crunchbaseDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["crunchbase"],
			},
		},
		options: [
			{
				name: "Acquisition Details",
				value: "acquisition",
				action: "Get acquisition details",
				description: "Get a Crunchbase acquisition by permalink, UUID or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/acquisition",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Acquisition Search",
				value: "acquisitions",
				action: "Get acquisition search",
				description: "Search Crunchbase acquisitions by acquirer, acquired company, the acquired company's location, deal type and announced date ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/acquisitions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "acquisitions",
								},
							},
						],
					},
				},
			},
			{
				name: "Autocomplete",
				value: "autocomplete",
				action: "Get autocomplete",
				description: "Complete a name on Crunchbase ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/autocomplete",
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
				name: "Company Details",
				value: "company",
				action: "Get company details",
				description: "Get a company's full Crunchbase profile by permalink, UUID, URL or name ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/company",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Lists",
				value: "companyList",
				action: "Get company lists",
				description: "Get every entry of one list on a Crunchbase company profile, page by page: funding rounds, investors, investments, acquisitions, exits, funds, employees, advisors, subsidiaries, similar companies, news, events, layoffs, partnerships, technologies and more ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/company/list",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "rows",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Lookup",
				value: "companyLookup",
				action: "Get company lookup",
				description: "Find the Crunchbase companies whose website is on a domain ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/company/lookup",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "companies",
								},
							},
						],
					},
				},
			},
			{
				name: "Company Search",
				value: "companies",
				action: "Get company search",
				description: "Search Crunchbase companies by name, description, domain, location, industry, headcount, funding stage and amount, investors, founders and scores ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/companies",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "companies",
								},
							},
						],
					},
				},
			},
			{
				name: "Event Details",
				value: "event",
				action: "Get event details",
				description: "Get a Crunchbase event by permalink, UUID, URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/event",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Event Lists",
				value: "eventList",
				action: "Get event lists",
				description: "Get every speaker, sponsor, exhibitor or contestant of a Crunchbase event, or the hubs that feature it, page by page ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/event/list",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "rows",
								},
							},
						],
					},
				},
			},
			{
				name: "Event Search",
				value: "events",
				action: "Get event search",
				description: "Search Crunchbase events by name, location, industry and start date ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/events",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "events",
								},
							},
						],
					},
				},
			},
			{
				name: "Fund Details",
				value: "fund",
				action: "Get fund details",
				description: "Get a Crunchbase investment fund by permalink, UUID or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/fund",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Funding Round Details",
				value: "fundingRound",
				action: "Get funding round details",
				description: "Get a Crunchbase funding round by permalink, UUID or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/funding-round",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Funding Round Investors",
				value: "fundingRoundInvestors",
				action: "Get funding round investors",
				description: "Get every investor in a Crunchbase funding round, page by page ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/funding-round/investors",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "investors",
								},
							},
						],
					},
				},
			},
			{
				name: "Funding Round Search",
				value: "fundingRounds",
				action: "Get funding round search",
				description: "Search Crunchbase funding rounds by company, investor, lead investor, round type, announced date, amount raised and the company's location or industry ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/funding-rounds",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "funding_rounds",
								},
							},
						],
					},
				},
			},
			{
				name: "Hub Details",
				value: "hub",
				action: "Get hub details",
				description: "Get a Crunchbase hub by permalink, UUID, URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/hub",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "categories",
								},
							},
						],
					},
				},
			},
			{
				name: "Hub Search",
				value: "hubs",
				action: "Get hub search",
				description: "Search Crunchbase hubs, the curated lists such as investor portfolios or top companies in a sector, by name ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/hubs",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "hubs",
								},
							},
						],
					},
				},
			},
			{
				name: "Investor Search",
				value: "investors",
				action: "Get investor search",
				description: "Search Crunchbase investors by name, investor type, stages backed, location and number of investments or exits ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/investors",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "investors",
								},
							},
						],
					},
				},
			},
			{
				name: "IPO Details",
				value: "ipo",
				action: "Get ipo details",
				description: "Get a Crunchbase IPO by permalink, UUID or URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/ipo",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "IPO Search",
				value: "ipos",
				action: "Get ipo search",
				description: "Search Crunchbase IPOs by stock exchange and date ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/ipos",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "ipos",
								},
							},
						],
					},
				},
			},
			{
				name: "News",
				value: "news",
				action: "Get news",
				description: "Get Crunchbase News articles, newest first ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/news",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "articles",
								},
							},
						],
					},
				},
			},
			{
				name: "People Search",
				value: "people",
				action: "Get people search",
				description: "Search people on Crunchbase by name, job title, current company, location, gender, investor type and number of investments ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/people",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "people",
								},
							},
						],
					},
				},
			},
			{
				name: "Person Details",
				value: "person",
				action: "Get person details",
				description: "Get a person's Crunchbase profile by permalink, UUID, URL or name ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/person",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "facet_ids",
								},
							},
						],
					},
				},
			},
			{
				name: "Person Lists",
				value: "personList",
				action: "Get person lists",
				description: "Get every entry of one list on a Crunchbase person profile, page by page: current or past jobs, board roles, education, investments, partner investments, exits, events, hubs or news ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/person/list",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "rows",
								},
							},
						],
					},
				},
			},
			{
				name: "School Search",
				value: "schools",
				action: "Get school search",
				description: "Search schools and universities on Crunchbase by name and location ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/crunchbase/schools",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "schools",
								},
							},
						],
					},
				},
			},
		],
		default: "acquisition",
	},
	...crunchbaseAcquisitionFields,
	...crunchbaseAcquisitionsFields,
	...crunchbaseAutocompleteFields,
	...crunchbaseCompanyFields,
	...crunchbaseCompanyListFields,
	...crunchbaseCompanyLookupFields,
	...crunchbaseCompaniesFields,
	...crunchbaseEventFields,
	...crunchbaseEventListFields,
	...crunchbaseEventsFields,
	...crunchbaseFundFields,
	...crunchbaseFundingRoundFields,
	...crunchbaseFundingRoundInvestorsFields,
	...crunchbaseFundingRoundsFields,
	...crunchbaseHubFields,
	...crunchbaseHubsFields,
	...crunchbaseInvestorsFields,
	...crunchbaseIpoFields,
	...crunchbaseIposFields,
	...crunchbaseNewsFields,
	...crunchbasePeopleFields,
	...crunchbasePersonFields,
	...crunchbasePersonListFields,
	...crunchbaseSchoolsFields,
];
