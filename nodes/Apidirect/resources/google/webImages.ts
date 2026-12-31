// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const googleWebImagesFields: INodeProperties[] = [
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
				resource: ["google"],
				operation: ["webImages"],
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
				resource: ["google"],
				operation: ["webImages"],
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
						name: "Panoramic",
						value: "panoramic",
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
				description: "Shape of the image: any (default), tall, square, wide, panoramic",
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
						name: "Black",
						value: "black",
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
						name: "Gray",
						value: "gray",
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
						name: "White",
						value: "white",
					},
					{
						name: "Yellow",
						value: "yellow",
					},
				],
				default: "any",
				description: "Main color of the image: any (default), red, orange, yellow, green, teal, blue, purple, pink, white, gray, black, brown",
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
				displayName: "File Type",
				name: "fileType",
				type: "options",
				options: [
					{
						name: "Any",
						value: "any",
					},
					{
						name: "Gif",
						value: "gif",
					},
					{
						name: "Ico",
						value: "ico",
					},
					{
						name: "Jpeg",
						value: "jpeg",
					},
					{
						name: "Jpg",
						value: "jpg",
					},
					{
						name: "Png",
						value: "png",
					},
					{
						name: "Raw",
						value: "raw",
					},
					{
						name: "Svg",
						value: "svg",
					},
					{
						name: "Webp",
						value: "webp",
					},
				],
				default: "any",
				description: "File format of the image: any (default), jpg, jpeg, png, gif, svg, webp, ico, raw",
				routing: {
					send: {
						type: "query",
						property: "file_type",
					},
				},
			},
			{
				displayName: "Safe Search",
				name: "safeSearch",
				type: "options",
				options: [
					{
						name: "Blur",
						value: "blur",
					},
					{
						name: "Off",
						value: "off",
					},
					{
						name: "On",
						value: "on",
					},
				],
				default: "blur",
				description: "SafeSearch level: off, blur (default), on",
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
						name: "Icon",
						value: "icon",
					},
					{
						name: "Large",
						value: "large",
					},
					{
						name: "Medium",
						value: "medium",
					},
				],
				default: "any",
				description: "Size of the image: any (default), large, medium, icon",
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
						name: "Face",
						value: "face",
					},
					{
						name: "Lineart",
						value: "lineart",
					},
					{
						name: "Photo",
						value: "photo",
					},
				],
				default: "any",
				description: "Kind of image: any (default), face, photo, clipart, lineart, animated",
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
						name: "Commercial",
						value: "commercial",
					},
					{
						name: "Creative Commons",
						value: "creative_commons",
					},
				],
				default: "any",
				description: "Usage rights of the image: any (default), creative_commons, commercial",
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
