// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import type { INodeProperties } from 'n8n-workflow';
import { quoraAnswerCommentsFields } from './answerComments';
import { quoraAnswerFields } from './answer';
import { quoraAnswerUpvotersFields } from './answerUpvoters';
import { quoraCommentRepliesFields } from './commentReplies';
import { quoraPostCommentsFields } from './postComments';
import { quoraPostFields } from './post';
import { quoraQuestionAnswersFields } from './questionAnswers';
import { quoraQuestionCommentsFields } from './questionComments';
import { quoraQuestionFields } from './question';
import { quoraQuestionFollowersFields } from './questionFollowers';
import { quoraSpaceFields } from './space';
import { quoraSpacePeopleFields } from './spacePeople';
import { quoraSpacePostsFields } from './spacePosts';
import { quoraTopicAnswersFields } from './topicAnswers';
import { quoraTopicFields } from './topic';
import { quoraUserAnswersFields } from './userAnswers';
import { quoraUserFollowersFields } from './userFollowers';
import { quoraUserFollowingFields } from './userFollowing';
import { quoraUserPostsFields } from './userPosts';
import { quoraUserFields } from './user';
import { quoraUserQuestionsFields } from './userQuestions';
import { quoraUserSpacesFields } from './userSpaces';
import { quoraUserTopicsFields } from './userTopics';

export const quoraDescription: INodeProperties[] = [
	{
		displayName: "Operation",
		name: "operation",
		type: "options",
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ["quora"],
			},
		},
		options: [
			{
				name: "Answer Comments",
				value: "answerComments",
				action: "Get answer comments",
				description: "Get the comments on a Quora answer, in recommended, newest or oldest order ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/answer/comments",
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
				name: "Answer Details",
				value: "answer",
				action: "Get answer details",
				description: "Get a single Quora answer by link or ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/answer",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "links",
								},
							},
						],
					},
				},
			},
			{
				name: "Answer Upvoters",
				value: "answerUpvoters",
				action: "Get answer upvoters",
				description: "Get the people who upvoted a Quora answer ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/answer/upvoters",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "upvoters",
								},
							},
						],
					},
				},
			},
			{
				name: "Comment Replies",
				value: "commentReplies",
				action: "Get comment replies",
				description: "Get the replies to a comment on a Quora answer, question or post, by the comment's ID ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/comment/replies",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "replies",
								},
							},
						],
					},
				},
			},
			{
				name: "Post Comments",
				value: "postComments",
				action: "Get post comments",
				description: "Get the comments on a Quora post, in recommended, newest or oldest order ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/post/comments",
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
				name: "Post Details",
				value: "post",
				action: "Get post details",
				description: "Get a single Quora post by link or ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/post",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "embeds",
								},
							},
						],
					},
				},
			},
			{
				name: "Question Answers",
				value: "questionAnswers",
				action: "Get question answers",
				description: "Get the answers to a Quora question in full, in recommended, most upvoted or newest order ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/question/answers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "inline_related_questions",
								},
							},
						],
					},
				},
			},
			{
				name: "Question Comments",
				value: "questionComments",
				action: "Get question comments",
				description: "Get the comments on a Quora question, in recommended, newest or oldest order ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/question/comments",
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
				name: "Question Details",
				value: "question",
				action: "Get question details",
				description: "Get a Quora question by link, slug or ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/question",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "topics",
								},
							},
						],
					},
				},
			},
			{
				name: "Question Followers",
				value: "questionFollowers",
				action: "Get question followers",
				description: "Get the people who follow a Quora question ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/question/followers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "followers",
								},
							},
						],
					},
				},
			},
			{
				name: "Space Details",
				value: "space",
				action: "Get space details",
				description: "Get a Quora Space by name, link or ID ($0.005 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/space",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "tabs",
								},
							},
						],
					},
				},
			},
			{
				name: "Space People",
				value: "spacePeople",
				action: "Get space people",
				description: "Get the admins, moderators, contributors or followers of a Quora Space ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/space/people",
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
				name: "Space Posts",
				value: "spacePosts",
				action: "Get space posts",
				description: "Get the posts in a Quora Space ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/space/posts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
								},
							},
						],
					},
				},
			},
			{
				name: "Topic Answers",
				value: "topicAnswers",
				action: "Get topic answers",
				description: "Get the answer feed of a Quora topic ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/topic/answers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "answers",
								},
							},
						],
					},
				},
			},
			{
				name: "Topic Details",
				value: "topic",
				action: "Get topic details",
				description: "Get a Quora topic by name, link or ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/topic",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "most_viewed_writers",
								},
							},
						],
					},
				},
			},
			{
				name: "User Answers",
				value: "userAnswers",
				action: "Get user answers",
				description: "Get a Quora user's answers in full, newest or most viewed first ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/answers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "answers",
								},
							},
						],
					},
				},
			},
			{
				name: "User Followers",
				value: "userFollowers",
				action: "Get user followers",
				description: "Get the people who follow a Quora user ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/followers",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "followers",
								},
							},
						],
					},
				},
			},
			{
				name: "User Following",
				value: "userFollowing",
				action: "Get user following",
				description: "Get the people, topics, Spaces or questions a Quora user follows ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/following",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "following",
								},
							},
						],
					},
				},
			},
			{
				name: "User Posts",
				value: "userPosts",
				action: "Get user posts",
				description: "Get a Quora user's posts in full ($0.005 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/posts",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "posts",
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
				description: "Get a Quora profile by name, link or user ID ($0.004 per request)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "top_writer_years",
								},
							},
						],
					},
				},
			},
			{
				name: "User Questions",
				value: "userQuestions",
				action: "Get user questions",
				description: "Get the questions a Quora user has asked ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/questions",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "questions",
								},
							},
						],
					},
				},
			},
			{
				name: "User Spaces",
				value: "userSpaces",
				action: "Get user spaces",
				description: "Get the Spaces a Quora user contributes to ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/spaces",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "spaces",
								},
							},
						],
					},
				},
			},
			{
				name: "User Topics",
				value: "userTopics",
				action: "Get user topics",
				description: "Get the topics a Quora user knows about ($0.004 per page)",
				routing: {
					request: {
						method: "GET",
						url: "/quora/user/topics",
					},
					output: {
						postReceive: [
							{
								type: "rootProperty",
								properties: {
									property: "topics",
								},
							},
						],
					},
				},
			},
		],
		default: "answerComments",
	},
	...quoraAnswerCommentsFields,
	...quoraAnswerFields,
	...quoraAnswerUpvotersFields,
	...quoraCommentRepliesFields,
	...quoraPostCommentsFields,
	...quoraPostFields,
	...quoraQuestionAnswersFields,
	...quoraQuestionCommentsFields,
	...quoraQuestionFields,
	...quoraQuestionFollowersFields,
	...quoraSpaceFields,
	...quoraSpacePeopleFields,
	...quoraSpacePostsFields,
	...quoraTopicAnswersFields,
	...quoraTopicFields,
	...quoraUserAnswersFields,
	...quoraUserFollowersFields,
	...quoraUserFollowingFields,
	...quoraUserPostsFields,
	...quoraUserFields,
	...quoraUserQuestionsFields,
	...quoraUserSpacesFields,
	...quoraUserTopicsFields,
];
