// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { pinterestBoardFields } from './board';
import { pinterestBoardPinsFields } from './boardPins';
import { pinterestBoardsFields } from './boards';
import { pinterestPinCommentsFields } from './pinComments';
import { pinterestPinFields } from './pin';
import { pinterestPinsFields } from './pins';
import { pinterestAutocompleteFields } from './autocomplete';
import { pinterestUserBoardsFields } from './userBoards';
import { pinterestUserPinsFields } from './userPins';
import { pinterestUserFields } from './user';
import { pinterestUsersFields } from './users';

export const pinterestDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["pinterest"],
			},
		},
		options: [
			{
				name: "Board Details",
				value: "board",
				action: "Get board details",
				description: "Get a Pinterest board by URL ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/board",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "board",
								},
							},
						],
					},
				},
			},
			{
				name: "Board Pins",
				value: "boardPins",
				action: "Get board pins",
				description: "Get the pins on a Pinterest board by URL ($0.012 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/board/pins",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "pins",
								},
							},
						],
					},
				},
			},
			{
				name: "Board Search",
				value: "boards",
				action: "Get board search",
				description: "Search Pinterest boards by keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/boards",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "boards",
								},
							},
						],
					},
				},
			},
			{
				name: "Pin Comments",
				value: "pinComments",
				action: "Get pin comments",
				description: "Get the comments on a Pinterest pin by URL or ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/pin/comments",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "comments",
								},
							},
						],
					},
				},
			},
			{
				name: "Pin Details",
				value: "pin",
				action: "Get pin details",
				description: "Get a single Pinterest pin by URL or ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/pin",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "pin",
								},
							},
						],
					},
				},
			},
			{
				name: "Pin Search",
				value: "pins",
				action: "Get pin search",
				description: "Search Pinterest pins by keyword ($0.012 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/pins",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "pins",
								},
							},
						],
					},
				},
			},
			{
				name: "Search Suggestions",
				value: "autocomplete",
				action: "Search suggestions",
				description: "Get Pinterest search suggestions for a partial search term ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/autocomplete",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "suggestions",
								},
							},
						],
					},
				},
			},
			{
				name: "User Boards",
				value: "userBoards",
				action: "Get user boards",
				description: "Get a Pinterest user's boards by username ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/user/boards",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "boards",
								},
							},
						],
					},
				},
			},
			{
				name: "User Pins",
				value: "userPins",
				action: "Get user pins",
				description: "Get a Pinterest user's pins by username ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/user/pins",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "pins",
								},
							},
						],
					},
				},
			},
			{
				name: "User Profile",
				value: "user",
				action: "Get user profile",
				description: "Get a Pinterest user's profile by username ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/user",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "user",
								},
							},
						],
					},
				},
			},
			{
				name: "User Search",
				value: "users",
				action: "Get user search",
				description: "Search Pinterest users by name or keyword ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/pinterest/users",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "users",
								},
							},
						],
					},
				},
			},
		],
		default: "board",
	},
	...pinterestBoardFields,
	...pinterestBoardPinsFields,
	...pinterestBoardsFields,
	...pinterestPinCommentsFields,
	...pinterestPinFields,
	...pinterestPinsFields,
	...pinterestAutocompleteFields,
	...pinterestUserBoardsFields,
	...pinterestUserPinsFields,
	...pinterestUserFields,
	...pinterestUsersFields,
];
