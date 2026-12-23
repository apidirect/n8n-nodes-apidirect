// This file is auto-generated from the API Direct endpoint catalog.
// Do not edit by hand.
import {
	NodeConnectionTypes,
	type INodePropertyOptions,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';
import { twitterDescription } from './resources/twitter';
import { facebookDescription } from './resources/facebook';
import { redditDescription } from './resources/reddit';
import { youtubeDescription } from './resources/youtube';
import { instagramDescription } from './resources/instagram';
import { threadsDescription } from './resources/threads';
import { truthsocialDescription } from './resources/truthsocial';
import { blueskyDescription } from './resources/bluesky';
import { substackDescription } from './resources/substack';
import { tiktokDescription } from './resources/tiktok';
import { amazonDescription } from './resources/amazon';
import { trustpilotDescription } from './resources/trustpilot';
import { g2Description } from './resources/g2';
import { pinterestDescription } from './resources/pinterest';
import { snapchatDescription } from './resources/snapchat';
import { telegramDescription } from './resources/telegram';
import { quoraDescription } from './resources/quora';
import { twitchDescription } from './resources/twitch';
import { yelpDescription } from './resources/yelp';
import { glassdoorDescription } from './resources/glassdoor';
import { indeedDescription } from './resources/indeed';
import { crunchbaseDescription } from './resources/crunchbase';
import { googleplayDescription } from './resources/googleplay';
import { appstoreDescription } from './resources/appstore';
import { capterraDescription } from './resources/capterra';
import { producthuntDescription } from './resources/producthunt';
import { mediumDescription } from './resources/medium';
import { googleDescription } from './resources/google';

// Platform names, including brand names like Threads that read as plurals
const resourceOptions: INodePropertyOptions[] = [
	{ name: "Amazon", value: "amazon" },
	{ name: "App Store", value: "appstore" },
	{ name: "Bluesky", value: "bluesky" },
	{ name: "Capterra", value: "capterra" },
	{ name: "Crunchbase", value: "crunchbase" },
	{ name: "Facebook", value: "facebook" },
	{ name: "G2", value: "g2" },
	{ name: "Glassdoor", value: "glassdoor" },
	{ name: "Google", value: "google" },
	{ name: "Google Play", value: "googleplay" },
	{ name: "Indeed", value: "indeed" },
	{ name: "Instagram", value: "instagram" },
	{ name: "Medium", value: "medium" },
	{ name: "Pinterest", value: "pinterest" },
	{ name: "Product Hunt", value: "producthunt" },
	{ name: "Quora", value: "quora" },
	{ name: "Reddit", value: "reddit" },
	{ name: "Snapchat", value: "snapchat" },
	{ name: "Substack", value: "substack" },
	{ name: "Telegram", value: "telegram" },
	{ name: "Threads", value: "threads" },
	{ name: "TikTok", value: "tiktok" },
	{ name: "Trustpilot", value: "trustpilot" },
	{ name: "Truth Social", value: "truthsocial" },
	{ name: "Twitch", value: "twitch" },
	{ name: "Twitter", value: "twitter" },
	{ name: "Yelp", value: "yelp" },
	{ name: "YouTube", value: "youtube" },
];

export class Apidirect implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'API Direct',
		name: 'apidirect',
		icon: { light: 'file:apidirect.svg', dark: 'file:apidirect.dark.svg' },
		group: ['transform'],
		version: [1, 2],
		// Readable subtitle, e.g. "Twitter: Search Posts" rather than "posts: twitter".
		// Operation values repeat across resources, so names are keyed by "resource.operation".
		subtitle:
			'={{ ({"amazon":"Amazon","appstore":"App Store","bluesky":"Bluesky","capterra":"Capterra","crunchbase":"Crunchbase","facebook":"Facebook","g2":"G2","glassdoor":"Glassdoor","google":"Google","googleplay":"Google Play","indeed":"Indeed","instagram":"Instagram","medium":"Medium","pinterest":"Pinterest","producthunt":"Product Hunt","quora":"Quora","reddit":"Reddit","snapchat":"Snapchat","substack":"Substack","telegram":"Telegram","threads":"Threads","tiktok":"TikTok","trustpilot":"Trustpilot","truthsocial":"Truth Social","twitch":"Twitch","twitter":"Twitter","yelp":"Yelp","youtube":"YouTube"})[$parameter["resource"]] + ": " + (({"twitter.posts":"Search Posts","twitter.users":"Search Users","twitter.trends":"Trends","twitter.tweetComments":"Tweet Comments","twitter.tweet":"Tweet Details","twitter.tweetQuotes":"Tweet Quotes","twitter.tweetRetweets":"Tweet Retweets","twitter.userFollowers":"User Followers","twitter.userFollowing":"User Following","twitter.user":"User Profile","twitter.userReplies":"User Replies","twitter.userTweets":"User Tweets","twitter.userVerifiedFollowers":"Verified Followers","facebook.ad":"Ad Details","facebook.ads":"Ad Library Search","facebook.adVariations":"Ad Variations","facebook.advertisers":"Advertiser Search","facebook.advertiserTargeting":"Advertiser Targeting","facebook.groupDetails":"Group Details","facebook.groupPosts":"Group Posts","facebook.groupSearch":"Group Posts Search","facebook.pageDetails":"Page Details","facebook.pagePhotos":"Page Photos","facebook.pagePosts":"Page Posts","facebook.pageReels":"Page Reels","facebook.pageReviews":"Page Reviews","facebook.pageVideos":"Page Videos","facebook.postComments":"Post Comments","facebook.searchEvents":"Search Events","facebook.searchLocations":"Search Locations","facebook.searchPages":"Search Pages","facebook.searchPosts":"Search Posts","facebook.searchVideos":"Search Videos","reddit.postComments":"Post Comments","reddit.postCrossposts":"Post Crossposts","reddit.post":"Post Details","reddit.comments":"Search Comments","reddit.posts":"Search Posts","reddit.subreddits":"Search Subreddits","reddit.users":"Search Users","reddit.subreddit":"Subreddit Details","reddit.subredditPosts":"Subreddit Posts","reddit.subredditRules":"Subreddit Rules","reddit.trending":"Trending Posts","reddit.userComments":"User Comments","reddit.userPosts":"User Posts","reddit.user":"User Profile","youtube.channelDetails":"Channel Details","youtube.channels":"Search Channels","youtube.videos":"Search Videos","youtube.comments":"Video Comments","youtube.videoDetails":"Video Details","instagram.commentReplies":"Comment Replies","instagram.hashtagPosts":"Hashtag Posts","instagram.highlightStories":"Highlight Stories","instagram.postComments":"Post Comments","instagram.post":"Post Details","instagram.postLikes":"Post Likes","instagram.posts":"Search Posts","instagram.users":"Search Users","instagram.userFollowers":"User Followers","instagram.userFollowing":"User Following","instagram.userHighlights":"User Highlights","instagram.userPosts":"User Posts","instagram.user":"User Profile","instagram.userStories":"User Stories","threads.posts":"Search Posts","threads.users":"Search Users","threads.userPosts":"User Posts","threads.user":"User Profile","truthsocial.userPosts":"User Posts","bluesky.postComments":"Post Comments","bluesky.post":"Post Details","bluesky.postLikes":"Post Likes","bluesky.postQuotes":"Post Quotes","bluesky.postReposts":"Post Reposts","bluesky.posts":"Search Posts","bluesky.users":"Search Users","bluesky.userFollowers":"User Followers","bluesky.userFollowing":"User Following","bluesky.userLikes":"User Likes","bluesky.userPosts":"User Posts","bluesky.user":"User Profile","substack.categoryFeed":"Category Feed","substack.categoryPublications":"Category Publications","substack.note":"Note Details","substack.postComments":"Post Comments","substack.post":"Post Details","substack.postLikes":"Post Likes","substack.publication":"Publication Details","substack.publicationPosts":"Publication Posts","substack.publicationRecommendations":"Publication Recommendations","substack.notes":"Search Notes","substack.posts":"Search Posts","substack.publications":"Search Publications","substack.users":"Search Users","substack.trending":"Trending Posts","substack.userActivity":"User Activity","substack.userPosts":"User Posts","substack.user":"User Profile","tiktok.commentReplies":"Comment Replies","tiktok.hashtag":"Hashtag Details","tiktok.hashtagVideos":"Hashtag Videos","tiktok.music":"Music Details","tiktok.musicVideos":"Music Videos","tiktok.playlist":"Playlist Details","tiktok.playlistVideos":"Playlist Videos","tiktok.hashtags":"Search Hashtags","tiktok.users":"Search Users","tiktok.videos":"Search Videos","tiktok.userFollowers":"User Followers","tiktok.userFollowing":"User Following","tiktok.userLikes":"User Likes","tiktok.user":"User Profile","tiktok.userStories":"User Stories","tiktok.userVideos":"User Videos","tiktok.videoComments":"Video Comments","tiktok.video":"Video Details","amazon.bestSellers":"Best Sellers","amazon.productDetails":"Product Details","amazon.products":"Product Search","amazon.sellerProducts":"Seller Products","amazon.sellerProfile":"Seller Profile","amazon.sellerReviews":"Seller Reviews","trustpilot.categoryCompanies":"Category Companies","trustpilot.category":"Category Details","trustpilot.categoryNewest":"Category Newest","trustpilot.categories":"Category Search","trustpilot.companyReviews":"Company Reviews","trustpilot.companies":"Company Search","trustpilot.user":"User Profile","g2.categories":"Categories","g2.categoryProducts":"Category Products","g2.productAlternatives":"Product Alternatives","g2.productsAutocomplete":"Product Autocomplete","g2.product":"Product Details","g2.productFeatures":"Product Features","g2.productIntegrations":"Product Integrations","g2.productPricing":"Product Pricing","g2.productReviews":"Product Reviews","g2.products":"Product Search","g2.review":"Review Details","g2.seller":"Seller Details","g2.sellers":"Seller Search","pinterest.board":"Board Details","pinterest.boardPins":"Board Pins","pinterest.boards":"Board Search","pinterest.pinComments":"Pin Comments","pinterest.pin":"Pin Details","pinterest.pins":"Pin Search","pinterest.autocomplete":"Search Suggestions","pinterest.userBoards":"User Boards","pinterest.userPins":"User Pins","pinterest.user":"User Profile","pinterest.users":"User Search","snapchat.lens":"Lens Details","snapchat.lenses":"Lens Directory","snapchat.spotlight":"Spotlight Details","snapchat.trending":"Trending Spotlight","snapchat.userHighlights":"User Highlights","snapchat.userLenses":"User Lenses","snapchat.user":"User Profile","snapchat.userStories":"User Stories","telegram.channel":"Channel Details","telegram.channelPosts":"Channel Posts","telegram.channelSearch":"Channel Search","telegram.postComments":"Post Comments","telegram.post":"Post Details","quora.answerComments":"Answer Comments","quora.answer":"Answer Details","quora.answerUpvoters":"Answer Upvoters","quora.commentReplies":"Comment Replies","quora.postComments":"Post Comments","quora.post":"Post Details","quora.questionAnswers":"Question Answers","quora.questionComments":"Question Comments","quora.question":"Question Details","quora.questionFollowers":"Question Followers","quora.space":"Space Details","quora.spacePeople":"Space People","quora.spacePosts":"Space Posts","quora.topicAnswers":"Topic Answers","quora.topic":"Topic Details","quora.userAnswers":"User Answers","quora.userFollowers":"User Followers","quora.userFollowing":"User Following","quora.userPosts":"User Posts","quora.user":"User Profile","quora.userQuestions":"User Questions","quora.userSpaces":"User Spaces","quora.userTopics":"User Topics","twitch.channelClips":"Channel Clips","twitch.channel":"Channel Details","twitch.channelSchedule":"Channel Schedule","twitch.channels":"Channel Search","twitch.channelStream":"Channel Stream","twitch.channelVideos":"Channel Videos","twitch.gameClips":"Game Clips","twitch.game":"Game Details","twitch.games":"Game Search","twitch.gameVideos":"Game Videos","twitch.team":"Team Details","twitch.topGames":"Top Games","twitch.topStreams":"Top Streams","yelp.businessesArea":"Area Search","yelp.business":"Business Details","yelp.businessLookup":"Business ID Lookup","yelp.businessMenu":"Business Menu","yelp.businessPhotos":"Business Photos","yelp.businessReviews":"Business Reviews","yelp.businesses":"Business Search","yelp.businessFind":"Find Business","yelp.businessDishes":"Popular Dishes","yelp.businessHighlights":"Review Highlights","glassdoor.company":"Company Details","glassdoor.companyInterviews":"Company Interviews","glassdoor.companyJobs":"Company Jobs","glassdoor.companyReviews":"Company Reviews","glassdoor.companySalaries":"Company Salaries","glassdoor.companies":"Company Search","indeed.company":"Company Details","indeed.companyReviews":"Company Reviews","indeed.companySalaries":"Company Salaries","indeed.companies":"Company Search","indeed.job":"Job Details","indeed.jobs":"Job Search","indeed.salary":"Salary Estimate","crunchbase.acquisition":"Acquisition Details","crunchbase.acquisitions":"Acquisition Search","crunchbase.autocomplete":"Autocomplete","crunchbase.company":"Company Details","crunchbase.companyList":"Company Lists","crunchbase.companyLookup":"Company Lookup","crunchbase.companies":"Company Search","crunchbase.event":"Event Details","crunchbase.eventList":"Event Lists","crunchbase.events":"Event Search","crunchbase.fund":"Fund Details","crunchbase.fundingRound":"Funding Round Details","crunchbase.fundingRoundInvestors":"Funding Round Investors","crunchbase.fundingRounds":"Funding Round Search","crunchbase.hub":"Hub Details","crunchbase.hubs":"Hub Search","crunchbase.investors":"Investor Search","crunchbase.ipo":"IPO Details","crunchbase.ipos":"IPO Search","crunchbase.news":"News","crunchbase.people":"People Search","crunchbase.person":"Person Details","crunchbase.personList":"Person Lists","crunchbase.schools":"School Search","googleplay.appDataSafety":"App Data Safety","googleplay.app":"App Details","googleplay.appPermissions":"App Permissions","googleplay.appReviews":"App Reviews","googleplay.apps":"App Search","googleplay.appsBulk":"Bulk App Details","googleplay.categories":"Categories","googleplay.developerApps":"Developer Apps","googleplay.autocomplete":"Search Suggestions","googleplay.appSimilar":"Similar Apps","googleplay.sitemap":"Sitemap","googleplay.topCharts":"Top Charts","appstore.app":"App Details","appstore.appReviews":"App Reviews","appstore.apps":"App Search","appstore.appsBulk":"Bulk App Details","appstore.categories":"Categories","appstore.appDeveloperApps":"Developer Apps","appstore.newApps":"New Apps","appstore.sitemap":"Sitemap","appstore.topCharts":"Top Charts","capterra.categories":"Categories","capterra.categoryProducts":"Category Products","capterra.productAlternatives":"Product Alternatives","capterra.productsAutocomplete":"Product Autocomplete","capterra.productsCompare":"Product Comparison","capterra.product":"Product Details","capterra.productPricing":"Product Pricing","capterra.productReviews":"Product Reviews","capterra.products":"Product Search","capterra.sitemap":"Sitemap","producthunt.categories":"Categories","producthunt.categoryProducts":"Category Products","producthunt.collection":"Collection Details","producthunt.collections":"Collections","producthunt.discussion":"Discussion Details","producthunt.discussions":"Discussions","producthunt.post":"Post Details","producthunt.posts":"Posts","producthunt.productReviews":"Product Reviews","producthunt.products":"Product Search","producthunt.topicPosts":"Topic Posts","producthunt.topics":"Topics","producthunt.user":"User Profile","producthunt.users":"User Search","medium.articleContent":"Article Content","medium.article":"Article Details","medium.articleResponses":"Article Responses","medium.articles":"Article Search","medium.list":"List Details","medium.publicationArticles":"Publication Articles","medium.publication":"Publication Details","medium.publications":"Publication Search","medium.tagArticles":"Tag Articles","medium.tags":"Tag Search","medium.userArticles":"User Articles","medium.userFollowers":"User Followers","medium.userFollowing":"User Following","medium.user":"User Profile","medium.users":"User Search","medium.userTopArticles":"User Top Articles","google.aiMode":"AI Mode","google.forumPosts":"Forum Posts","google.newsArticles":"News Articles","google.placesDetails":"Place Details","google.placesPhotos":"Place Photos","google.placesReviews":"Place Reviews","google.placesSearch":"Places Search","google.webSearch":"Web Search"})[$parameter["resource"] + "." + $parameter["operation"]] || $parameter["operation"]) }}',
		description: 'Search and monitor social media, news, and the web via the API Direct social listening API',
		defaults: {
			name: 'API Direct',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'apidirectApi', required: true }],
		requestDefaults: {
			baseURL: 'https://apidirect.io/v1',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: resourceOptions,
				default: 'twitter',
			},
			...twitterDescription,
			...facebookDescription,
			...redditDescription,
			...youtubeDescription,
			...instagramDescription,
			...threadsDescription,
			...truthsocialDescription,
			...blueskyDescription,
			...substackDescription,
			...tiktokDescription,
			...amazonDescription,
			...trustpilotDescription,
			...g2Description,
			...pinterestDescription,
			...snapchatDescription,
			...telegramDescription,
			...quoraDescription,
			...twitchDescription,
			...yelpDescription,
			...glassdoorDescription,
			...indeedDescription,
			...crunchbaseDescription,
			...googleplayDescription,
			...appstoreDescription,
			...capterraDescription,
			...producthuntDescription,
			...mediumDescription,
			...googleDescription,
		],
	};
}
