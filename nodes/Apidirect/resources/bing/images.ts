// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const bingImagesFields: INodeProperties[] = [
	{
		displayName: "Query",
		name: "query",
		type: "string",
		default: "",
		description: "Search keyword",
		routing: {
			send: {
				type: "query",
				property: "query",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["bing"],
				operation: ["images"],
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
				resource: ["bing"],
				operation: ["images"],
			},
		},
		options: [
			{
				displayName: "Aspect Ratio",
				name: "aspectRatio",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Square",
						value: "square",
					},
					{
						name: "Tall",
						value: "tall",
					},
					{
						name: "Wide",
						value: "wide",
					},
				],
				default: "any",
				description: "Shape of the image: any (default), square, wide, tall",
				routing: {
					send: {
						type: "query",
						property: "aspect_ratio",
					},
				},
			},
			{
				displayName: "Color",
				name: "color",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Blue",
						value: "blue",
					},
					{
						name: "Brown",
						value: "brown",
					},
					{
						name: "Full",
						value: "full",
					},
					{
						name: "Grayscale",
						value: "grayscale",
					},
					{
						name: "Green",
						value: "green",
					},
					{
						name: "Orange",
						value: "orange",
					},
					{
						name: "Pink",
						value: "pink",
					},
					{
						name: "Purple",
						value: "purple",
					},
					{
						name: "Red",
						value: "red",
					},
					{
						name: "Teal",
						value: "teal",
					},
					{
						name: "Yellow",
						value: "yellow",
					},
				],
				default: "any",
				description: "Color of the image: any (default), full, grayscale, red, orange, yellow, green, teal, blue, purple, pink, brown",
				routing: {
					send: {
						type: "query",
						property: "color",
					},
				},
			},
			{
				displayName: "Country",
				name: "country",
				type: "string",
				default: "us",
				description: "Country to search in, as a 2-letter code (default: us)",
				routing: {
					send: {
						type: "query",
						property: "country",
					},
				},
			},
			{
				displayName: "Language",
				name: "language",
				type: "string",
				default: "en",
				description: "Language of the results, as a 2-letter code (default: en)",
				routing: {
					send: {
						type: "query",
						property: "language",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-10 (default: 1). Each page returns up to 35 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
			{
				displayName: "People",
				name: "people",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Face",
						value: "face",
					},
					{
						name: "Portrait",
						value: "portrait",
					},
				],
				default: "any",
				description: "How people appear in the image: any (default), face, portrait",
				routing: {
					send: {
						type: "query",
						property: "people",
					},
				},
			},
			{
				displayName: "Safe Search",
				name: "safeSearch",
				type: "options",
				options: [
					{
						name: "Moderate",
						value: "moderate",
					},
					{
						name: "Off",
						value: "off",
					},
					{
						name: "Strict",
						value: "strict",
					},
				],
				default: "off",
				description: "SafeSearch level: off (default), moderate, strict",
				routing: {
					send: {
						type: "query",
						property: "safe_search",
					},
				},
			},
			{
				displayName: "Size",
				name: "size",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Large",
						value: "large",
					},
					{
						name: "Medium",
						value: "medium",
					},
					{
						name: "Small",
						value: "small",
					},
					{
						name: "Wallpaper",
						value: "wallpaper",
					},
				],
				default: "any",
				description: "Size of the image: any (default), small, medium, large, wallpaper",
				routing: {
					send: {
						type: "query",
						property: "size",
					},
				},
			},
			{
				displayName: "Time",
				name: "time",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Day",
						value: "day",
					},
					{
						name: "Month",
						value: "month",
					},
					{
						name: "Week",
						value: "week",
					},
					{
						name: "Year",
						value: "year",
					},
				],
				default: "any",
				description: "How far back to search: any (default), day, week, month, year",
				routing: {
					send: {
						type: "query",
						property: "time",
					},
				},
			},
			{
				displayName: "Type",
				name: "type",
				type: "options",
				options: [
					{
						name: "Animated",
						value: "animated",
					},
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Clipart",
						value: "clipart",
					},
					{
						name: "Lineart",
						value: "lineart",
					},
					{
						name: "Photo",
						value: "photo",
					},
					{
						name: "Transparent",
						value: "transparent",
					},
				],
				default: "any",
				description: "Kind of image: any (default), photo, clipart, lineart, animated, transparent",
				routing: {
					send: {
						type: "query",
						property: "type",
					},
				},
			},
			{
				displayName: "Usage Rights",
				name: "usageRights",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Creative Commons",
						value: "creative_commons",
					},
					{
						name: "Free To Share",
						value: "free_to_share",
					},
					{
						name: "Public Domain",
						value: "public_domain",
					},
				],
				default: "any",
				description: "Usage rights of the image: any (default), creative_commons, public_domain, free_to_share",
				routing: {
					send: {
						type: "query",
						property: "usage_rights",
					},
				},
			},
		],
	},
];
