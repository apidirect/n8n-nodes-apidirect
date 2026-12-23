// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';

export const quoraCommentRepliesFields: INodeProperties[] = [
	{
		displayName: "Comment ID",
		name: "commentId",
		type: "string",
		default: "",
		description: "ID of the comment, from the comment_id of a comment",
		routing: {
			send: {
				type: "query",
				property: "comment_id",
			},
		},
		required: true,
		displayOptions: {
			show: {
				resource: ["quora"],
				operation: ["commentReplies"],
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
				resource: ["quora"],
				operation: ["commentReplies"],
			},
		},
		options: [
			{
				displayName: "Content Type",
				name: "contentType",
				type: "options",
				options: [
					{
						name: "Answer Comment",
						value: "answer_comment",
					},
					{
						name: "Post Comment",
						value: "post_comment",
					},
					{
						name: "Question Comment",
						value: "question_comment",
					},
				],
				default: "answer_comment",
				description: "Type of the comment, from the content_type of the same comment: answer_comment (default), question_comment, post_comment",
				routing: {
					send: {
						type: "query",
						property: "content_type",
					},
				},
			},
			{
				displayName: "Pages",
				name: "pages",
				type: "number",
				default: 1,
				description: "Number of pages to fetch, 1-20 (default: 1). Each page returns up to 10 results. Each page fetched is billed as one request.",
				routing: {
					send: {
						type: "query",
						property: "pages",
					},
				},
			},
		],
	},
];
