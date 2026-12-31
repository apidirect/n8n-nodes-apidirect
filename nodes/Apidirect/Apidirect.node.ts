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
import { airbnbDescription } from './resources/airbnb';
import { aliexpressDescription } from './resources/aliexpress';
import { ashbyDescription } from './resources/ashby';
import { bingDescription } from './resources/bing';
import { bookingDescription } from './resources/booking';
import { chatgptDescription } from './resources/chatgpt';
import { copilotDescription } from './resources/copilot';
import { douyinDescription } from './resources/douyin';
import { ebayDescription } from './resources/ebay';
import { etsyDescription } from './resources/etsy';
import { geminiDescription } from './resources/gemini';
import { googleadsDescription } from './resources/googleads';
import { googletrendsDescription } from './resources/googletrends';
import { greenhouseDescription } from './resources/greenhouse';
import { leverDescription } from './resources/lever';
import { naukriDescription } from './resources/naukri';
import { shopifyDescription } from './resources/shopify';
import { similarwebDescription } from './resources/similarweb';
import { tiktokshopDescription } from './resources/tiktokshop';
import { tripadvisorDescription } from './resources/tripadvisor';
import { upworkDescription } from './resources/upwork';
import { walmartDescription } from './resources/walmart';
import { websiteDescription } from './resources/website';
import { workableDescription } from './resources/workable';
import { workdayDescription } from './resources/workday';
import { xiaohongshuDescription } from './resources/xiaohongshu';
import { zillowDescription } from './resources/zillow';
import { googleDescription } from './resources/google';

// Platform names, including brand names like Threads that read as plurals
const resourceOptions: INodePropertyOptions[] = [
	{ name: "Airbnb", value: "airbnb" },
	{ name: "AliExpress", value: "aliexpress" },
	{ name: "Amazon", value: "amazon" },
	{ name: "App Store", value: "appstore" },
	{ name: "Ashby", value: "ashby" },
	{ name: "Bing", value: "bing" },
	{ name: "Bluesky", value: "bluesky" },
	{ name: "Booking.com", value: "booking" },
	{ name: "Capterra", value: "capterra" },
	{ name: "ChatGPT", value: "chatgpt" },
	{ name: "Copilot", value: "copilot" },
	{ name: "Crunchbase", value: "crunchbase" },
	{ name: "Douyin", value: "douyin" },
	{ name: "eBay", value: "ebay" },
	{ name: "Etsy", value: "etsy" },
	{ name: "Facebook", value: "facebook" },
	{ name: "G2", value: "g2" },
	{ name: "Gemini", value: "gemini" },
	{ name: "Glassdoor", value: "glassdoor" },
	{ name: "Google", value: "google" },
	{ name: "Google Ads Transparency", value: "googleads" },
	{ name: "Google Play", value: "googleplay" },
	{ name: "Google Trends", value: "googletrends" },
	{ name: "Greenhouse", value: "greenhouse" },
	{ name: "Indeed", value: "indeed" },
	{ name: "Instagram", value: "instagram" },
	{ name: "Lever", value: "lever" },
	{ name: "Medium", value: "medium" },
	{ name: "Naukri", value: "naukri" },
	{ name: "Pinterest", value: "pinterest" },
	{ name: "Product Hunt", value: "producthunt" },
	{ name: "Quora", value: "quora" },
	{ name: "Reddit", value: "reddit" },
	{ name: "Shopify", value: "shopify" },
	{ name: "Similarweb", value: "similarweb" },
	{ name: "Snapchat", value: "snapchat" },
	{ name: "Substack", value: "substack" },
	{ name: "Telegram", value: "telegram" },
	{ name: "Threads", value: "threads" },
	{ name: "TikTok", value: "tiktok" },
	{ name: "TikTok Shop", value: "tiktokshop" },
	{ name: "Tripadvisor", value: "tripadvisor" },
	{ name: "Trustpilot", value: "trustpilot" },
	{ name: "Truth Social", value: "truthsocial" },
	{ name: "Twitch", value: "twitch" },
	{ name: "Twitter", value: "twitter" },
	{ name: "Upwork", value: "upwork" },
	{ name: "Walmart", value: "walmart" },
	{ name: "Websites", value: "website" },
	{ name: "Workable", value: "workable" },
	{ name: "Workday", value: "workday" },
	{ name: "Xiaohongshu", value: "xiaohongshu" },
	{ name: "Yelp", value: "yelp" },
	{ name: "YouTube", value: "youtube" },
	{ name: "Zillow", value: "zillow" },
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
			'={{ ({"airbnb":"Airbnb","aliexpress":"AliExpress","amazon":"Amazon","appstore":"App Store","ashby":"Ashby","bing":"Bing","bluesky":"Bluesky","booking":"Booking.com","capterra":"Capterra","chatgpt":"ChatGPT","copilot":"Copilot","crunchbase":"Crunchbase","douyin":"Douyin","ebay":"eBay","etsy":"Etsy","facebook":"Facebook","g2":"G2","gemini":"Gemini","glassdoor":"Glassdoor","google":"Google","googleads":"Google Ads Transparency","googleplay":"Google Play","googletrends":"Google Trends","greenhouse":"Greenhouse","indeed":"Indeed","instagram":"Instagram","lever":"Lever","medium":"Medium","naukri":"Naukri","pinterest":"Pinterest","producthunt":"Product Hunt","quora":"Quora","reddit":"Reddit","shopify":"Shopify","similarweb":"Similarweb","snapchat":"Snapchat","substack":"Substack","telegram":"Telegram","threads":"Threads","tiktok":"TikTok","tiktokshop":"TikTok Shop","tripadvisor":"Tripadvisor","trustpilot":"Trustpilot","truthsocial":"Truth Social","twitch":"Twitch","twitter":"Twitter","upwork":"Upwork","walmart":"Walmart","website":"Websites","workable":"Workable","workday":"Workday","xiaohongshu":"Xiaohongshu","yelp":"Yelp","youtube":"YouTube","zillow":"Zillow"})[$parameter["resource"]] + ": " + (({"twitter.posts":"Search Posts","twitter.users":"Search Users","twitter.trends":"Trends","twitter.tweetComments":"Tweet Comments","twitter.tweet":"Tweet Details","twitter.tweetQuotes":"Tweet Quotes","twitter.tweetRetweets":"Tweet Retweets","twitter.userFollowers":"User Followers","twitter.userFollowing":"User Following","twitter.user":"User Profile","twitter.userReplies":"User Replies","twitter.userTweets":"User Tweets","twitter.userVerifiedFollowers":"Verified Followers","facebook.ad":"Ad Details","facebook.ads":"Ad Library Search","facebook.adVariations":"Ad Variations","facebook.advertisers":"Advertiser Search","facebook.advertiserTargeting":"Advertiser Targeting","facebook.groupDetails":"Group Details","facebook.groupPosts":"Group Posts","facebook.groupSearch":"Group Posts Search","facebook.marketplaceCategory":"Marketplace Category Listings","facebook.marketplaceListing":"Marketplace Listing Details","facebook.marketplaceListings":"Marketplace Search","facebook.pageDetails":"Page Details","facebook.pagePhotos":"Page Photos","facebook.pagePosts":"Page Posts","facebook.pageReels":"Page Reels","facebook.pageReviews":"Page Reviews","facebook.pageVideos":"Page Videos","facebook.postComments":"Post Comments","facebook.searchEvents":"Search Events","facebook.searchLocations":"Search Locations","facebook.searchPages":"Search Pages","facebook.searchPosts":"Search Posts","facebook.searchVideos":"Search Videos","reddit.postComments":"Post Comments","reddit.postCrossposts":"Post Crossposts","reddit.post":"Post Details","reddit.comments":"Search Comments","reddit.posts":"Search Posts","reddit.subreddits":"Search Subreddits","reddit.users":"Search Users","reddit.subreddit":"Subreddit Details","reddit.subredditPosts":"Subreddit Posts","reddit.subredditRules":"Subreddit Rules","reddit.trending":"Trending Posts","reddit.userComments":"User Comments","reddit.userPosts":"User Posts","reddit.user":"User Profile","youtube.channelDetails":"Channel Details","youtube.channelShorts":"Channel Shorts","youtube.channelVideos":"Channel Videos","youtube.playlistVideos":"Playlist Videos","youtube.videoRelated":"Related Videos","youtube.channels":"Search Channels","youtube.videos":"Search Videos","youtube.comments":"Video Comments","youtube.videoDetails":"Video Details","youtube.videoTranscript":"Video Transcript","instagram.commentReplies":"Comment Replies","instagram.hashtagPosts":"Hashtag Posts","instagram.highlightStories":"Highlight Stories","instagram.postComments":"Post Comments","instagram.post":"Post Details","instagram.postLikes":"Post Likes","instagram.posts":"Search Posts","instagram.users":"Search Users","instagram.userFollowers":"User Followers","instagram.userFollowing":"User Following","instagram.userHighlights":"User Highlights","instagram.userPosts":"User Posts","instagram.user":"User Profile","instagram.userStories":"User Stories","threads.posts":"Search Posts","threads.users":"Search Users","threads.userPosts":"User Posts","threads.user":"User Profile","truthsocial.userPosts":"User Posts","bluesky.postComments":"Post Comments","bluesky.post":"Post Details","bluesky.postLikes":"Post Likes","bluesky.postQuotes":"Post Quotes","bluesky.postReposts":"Post Reposts","bluesky.posts":"Search Posts","bluesky.users":"Search Users","bluesky.userFollowers":"User Followers","bluesky.userFollowing":"User Following","bluesky.userLikes":"User Likes","bluesky.userPosts":"User Posts","bluesky.user":"User Profile","substack.categoryFeed":"Category Feed","substack.categoryPublications":"Category Publications","substack.note":"Note Details","substack.postComments":"Post Comments","substack.post":"Post Details","substack.postLikes":"Post Likes","substack.publication":"Publication Details","substack.publicationPosts":"Publication Posts","substack.publicationRecommendations":"Publication Recommendations","substack.notes":"Search Notes","substack.posts":"Search Posts","substack.publications":"Search Publications","substack.users":"Search Users","substack.trending":"Trending Posts","substack.userActivity":"User Activity","substack.userPosts":"User Posts","substack.user":"User Profile","tiktok.ad":"Ad Details","tiktok.commentReplies":"Comment Replies","tiktok.hashtag":"Hashtag Details","tiktok.hashtagVideos":"Hashtag Videos","tiktok.music":"Music Details","tiktok.musicVideos":"Music Videos","tiktok.playlist":"Playlist Details","tiktok.playlistVideos":"Playlist Videos","tiktok.hashtags":"Search Hashtags","tiktok.users":"Search Users","tiktok.videos":"Search Videos","tiktok.ads":"Top Ads Search","tiktok.userFollowers":"User Followers","tiktok.userFollowing":"User Following","tiktok.userLikes":"User Likes","tiktok.user":"User Profile","tiktok.userStories":"User Stories","tiktok.userVideos":"User Videos","tiktok.videoComments":"Video Comments","tiktok.video":"Video Details","amazon.bestSellers":"Best Sellers","amazon.productDetails":"Product Details","amazon.products":"Product Search","amazon.sellerProducts":"Seller Products","amazon.sellerProfile":"Seller Profile","amazon.sellerReviews":"Seller Reviews","trustpilot.categoryCompanies":"Category Companies","trustpilot.category":"Category Details","trustpilot.categoryNewest":"Category Newest","trustpilot.categories":"Category Search","trustpilot.companyReviews":"Company Reviews","trustpilot.companies":"Company Search","trustpilot.user":"User Profile","g2.categories":"Categories","g2.categoryProducts":"Category Products","g2.productAlternatives":"Product Alternatives","g2.productsAutocomplete":"Product Autocomplete","g2.product":"Product Details","g2.productFeatures":"Product Features","g2.productIntegrations":"Product Integrations","g2.productPricing":"Product Pricing","g2.productReviews":"Product Reviews","g2.products":"Product Search","g2.review":"Review Details","g2.seller":"Seller Details","g2.sellers":"Seller Search","pinterest.board":"Board Details","pinterest.boardPins":"Board Pins","pinterest.boards":"Board Search","pinterest.pinComments":"Pin Comments","pinterest.pin":"Pin Details","pinterest.pins":"Pin Search","pinterest.autocomplete":"Search Suggestions","pinterest.userBoards":"User Boards","pinterest.userPins":"User Pins","pinterest.user":"User Profile","pinterest.users":"User Search","snapchat.lens":"Lens Details","snapchat.lenses":"Lens Directory","snapchat.spotlight":"Spotlight Details","snapchat.trending":"Trending Spotlight","snapchat.userHighlights":"User Highlights","snapchat.userLenses":"User Lenses","snapchat.user":"User Profile","snapchat.userStories":"User Stories","telegram.channel":"Channel Details","telegram.channelPosts":"Channel Posts","telegram.channelSearch":"Channel Search","telegram.postComments":"Post Comments","telegram.post":"Post Details","quora.answerComments":"Answer Comments","quora.answer":"Answer Details","quora.answerUpvoters":"Answer Upvoters","quora.commentReplies":"Comment Replies","quora.postComments":"Post Comments","quora.post":"Post Details","quora.questionAnswers":"Question Answers","quora.questionComments":"Question Comments","quora.question":"Question Details","quora.questionFollowers":"Question Followers","quora.space":"Space Details","quora.spacePeople":"Space People","quora.spacePosts":"Space Posts","quora.topicAnswers":"Topic Answers","quora.topic":"Topic Details","quora.userAnswers":"User Answers","quora.userFollowers":"User Followers","quora.userFollowing":"User Following","quora.userPosts":"User Posts","quora.user":"User Profile","quora.userQuestions":"User Questions","quora.userSpaces":"User Spaces","quora.userTopics":"User Topics","twitch.channelClips":"Channel Clips","twitch.channel":"Channel Details","twitch.channelSchedule":"Channel Schedule","twitch.channels":"Channel Search","twitch.channelStream":"Channel Stream","twitch.channelVideos":"Channel Videos","twitch.gameClips":"Game Clips","twitch.game":"Game Details","twitch.games":"Game Search","twitch.gameVideos":"Game Videos","twitch.team":"Team Details","twitch.topGames":"Top Games","twitch.topStreams":"Top Streams","yelp.businessesArea":"Area Search","yelp.business":"Business Details","yelp.businessLookup":"Business ID Lookup","yelp.businessMenu":"Business Menu","yelp.businessPhotos":"Business Photos","yelp.businessReviews":"Business Reviews","yelp.businesses":"Business Search","yelp.businessFind":"Find Business","yelp.businessDishes":"Popular Dishes","yelp.businessHighlights":"Review Highlights","glassdoor.company":"Company Details","glassdoor.companyInterviews":"Company Interviews","glassdoor.companyJobs":"Company Jobs","glassdoor.companyReviews":"Company Reviews","glassdoor.companySalaries":"Company Salaries","glassdoor.companies":"Company Search","indeed.company":"Company Details","indeed.companyReviews":"Company Reviews","indeed.companySalaries":"Company Salaries","indeed.companies":"Company Search","indeed.job":"Job Details","indeed.jobs":"Job Search","indeed.salary":"Salary Estimate","crunchbase.acquisition":"Acquisition Details","crunchbase.acquisitions":"Acquisition Search","crunchbase.autocomplete":"Autocomplete","crunchbase.company":"Company Details","crunchbase.companyList":"Company Lists","crunchbase.companyLookup":"Company Lookup","crunchbase.companies":"Company Search","crunchbase.event":"Event Details","crunchbase.eventList":"Event Lists","crunchbase.events":"Event Search","crunchbase.fund":"Fund Details","crunchbase.fundingRound":"Funding Round Details","crunchbase.fundingRoundInvestors":"Funding Round Investors","crunchbase.fundingRounds":"Funding Round Search","crunchbase.hub":"Hub Details","crunchbase.hubs":"Hub Search","crunchbase.investors":"Investor Search","crunchbase.ipo":"IPO Details","crunchbase.ipos":"IPO Search","crunchbase.news":"News","crunchbase.people":"People Search","crunchbase.person":"Person Details","crunchbase.personList":"Person Lists","crunchbase.schools":"School Search","googleplay.appDataSafety":"App Data Safety","googleplay.app":"App Details","googleplay.appPermissions":"App Permissions","googleplay.appReviews":"App Reviews","googleplay.apps":"App Search","googleplay.appsBulk":"Bulk App Details","googleplay.categories":"Categories","googleplay.developerApps":"Developer Apps","googleplay.autocomplete":"Search Suggestions","googleplay.appSimilar":"Similar Apps","googleplay.sitemap":"Sitemap","googleplay.topCharts":"Top Charts","appstore.app":"App Details","appstore.appReviews":"App Reviews","appstore.apps":"App Search","appstore.appsBulk":"Bulk App Details","appstore.categories":"Categories","appstore.appDeveloperApps":"Developer Apps","appstore.newApps":"New Apps","appstore.sitemap":"Sitemap","appstore.topCharts":"Top Charts","capterra.categories":"Categories","capterra.categoryProducts":"Category Products","capterra.productAlternatives":"Product Alternatives","capterra.productsAutocomplete":"Product Autocomplete","capterra.productsCompare":"Product Comparison","capterra.product":"Product Details","capterra.productPricing":"Product Pricing","capterra.productReviews":"Product Reviews","capterra.products":"Product Search","capterra.sitemap":"Sitemap","producthunt.categories":"Categories","producthunt.categoryProducts":"Category Products","producthunt.collection":"Collection Details","producthunt.collections":"Collections","producthunt.discussion":"Discussion Details","producthunt.discussions":"Discussions","producthunt.post":"Post Details","producthunt.posts":"Posts","producthunt.productReviews":"Product Reviews","producthunt.products":"Product Search","producthunt.topicPosts":"Topic Posts","producthunt.topics":"Topics","producthunt.user":"User Profile","producthunt.users":"User Search","medium.articleContent":"Article Content","medium.article":"Article Details","medium.articleResponses":"Article Responses","medium.articles":"Article Search","medium.list":"List Details","medium.publicationArticles":"Publication Articles","medium.publication":"Publication Details","medium.publications":"Publication Search","medium.tagArticles":"Tag Articles","medium.tags":"Tag Search","medium.userArticles":"User Articles","medium.userFollowers":"User Followers","medium.userFollowing":"User Following","medium.user":"User Profile","medium.users":"User Search","medium.userTopArticles":"User Top Articles","airbnb.listingCalendar":"Listing Calendar","airbnb.listing":"Listing Details","airbnb.listingHost":"Listing Host","airbnb.listingReviews":"Listing Reviews","airbnb.listings":"Listing Search","airbnb.autocomplete":"Location Autocomplete","aliexpress.deals":"Deals","aliexpress.productDescription":"Product Description","aliexpress.product":"Product Details","aliexpress.productReviews":"Product Reviews","aliexpress.products":"Product Search","aliexpress.productShipping":"Product Shipping","aliexpress.productSimilar":"Similar Products","aliexpress.store":"Store Details","ashby.companyJobs":"Company Jobs","ashby.job":"Job Details","bing.images":"Image Search","bing.news":"News Search","bing.shopping":"Shopping Search","bing.videos":"Video Search","bing.search":"Web Search","booking.destinations":"Destination Search","booking.hotelAvailability":"Hotel Availability","booking.hotel":"Hotel Details","booking.hotelReviews":"Hotel Reviews","booking.hotels":"Hotel Search","chatgpt.answer":"Answer","copilot.answer":"Answer","douyin.commentReplies":"Comment Replies","douyin.hashtag":"Hashtag Details","douyin.music":"Music Details","douyin.videoRelated":"Related Videos","douyin.trending":"Trending Searches","douyin.user":"User Profile","douyin.users":"User Search","douyin.userVideos":"User Videos","douyin.videoComments":"Video Comments","douyin.video":"Video Details","douyin.videos":"Video Search","ebay.categories":"Categories","ebay.deals":"Daily Deals","ebay.item":"Item Details","ebay.items":"Item Search","ebay.sellerItems":"Seller Items","ebay.seller":"Seller Profile","ebay.sellerSold":"Seller Sales","ebay.itemSold":"Sold Item Details","etsy.categoryListings":"Category Listings","etsy.listing":"Listing Details","etsy.listingReviews":"Listing Reviews","etsy.listings":"Listing Search","etsy.autocomplete":"Search Suggestions","etsy.shop":"Shop Details","etsy.shopListings":"Shop Listings","etsy.shopReviews":"Shop Reviews","gemini.answer":"Answer","googleads.ad":"Ad Details","googleads.ads":"Advertiser Ads","googleads.autocomplete":"Advertiser Autocomplete","googleads.advertiser":"Advertiser Details","googleads.advertisers":"Advertiser Search","googleads.adsPolitical":"Political Ads","googletrends.autocomplete":"Autocomplete","googletrends.categories":"Categories","googletrends.regions":"Interest by Region","googletrends.interest":"Interest Over Time","googletrends.trendingRealtime":"Realtime Trending","googletrends.relatedQueries":"Related Queries","googletrends.trending":"Trending Now","greenhouse.companyJobs":"Company Jobs","greenhouse.job":"Job Details","lever.companyJobs":"Company Jobs","lever.job":"Job Details","naukri.autocomplete":"Autocomplete","naukri.company":"Company Details","naukri.companyJobs":"Company Jobs","naukri.job":"Job Details","naukri.jobs":"Job Search","naukri.filters":"Search Filters","naukri.jobSimilar":"Similar Jobs","shopify.storeCollection":"Collection Details","shopify.storeCollectionProducts":"Collection Products","shopify.storeProduct":"Product Details","shopify.storeProductRecommendations":"Product Recommendations","shopify.storeCollections":"Store Collections","shopify.storeContacts":"Store Contacts","shopify.store":"Store Details","shopify.storePages":"Store Pages","shopify.storeProducts":"Store Products","shopify.storeSearch":"Store Search","similarweb.amazonCategories":"Amazon Categories","similarweb.amazonTopBrands":"Amazon Top Brands","similarweb.appCategories":"App Categories","similarweb.app":"App Details","similarweb.autocomplete":"Autocomplete","similarweb.browserShare":"Browser Market Share","similarweb.company":"Company Details","similarweb.deviceShare":"Device Market Share","similarweb.search":"Search","similarweb.serpVolatility":"SERP Volatility","similarweb.websiteSimilar":"Similar Websites","similarweb.technology":"Technology Details","similarweb.topApps":"Top Apps","similarweb.topWebsites":"Top Websites","similarweb.trendingApps":"Trending Apps","similarweb.trendingWebsites":"Trending Websites","similarweb.websiteAiTraffic":"Website AI Traffic","similarweb.categories":"Website Categories","similarweb.websiteCompetitors":"Website Competitors","similarweb.website":"Website Traffic","tiktokshop.bestSellers":"Best Sellers","tiktokshop.productsBulk":"Bulk Product Details","tiktokshop.categories":"Categories","tiktokshop.categoryProducts":"Category Products","tiktokshop.deals":"Deals","tiktokshop.flashSales":"Flash Sales","tiktokshop.product":"Product Details","tiktokshop.productReviews":"Product Reviews","tiktokshop.products":"Product Search","tiktokshop.recommended":"Recommended Products","tiktokshop.productRelated":"Related Products","tiktokshop.sellerProducts":"Seller Products","tiktokshop.seller":"Seller Profile","tiktokshop.sellers":"Seller Search","tripadvisor.attractions":"Attraction Search","tripadvisor.hotels":"Hotel Search","tripadvisor.location":"Location Details","tripadvisor.locationPhotos":"Location Photos","tripadvisor.locationReviews":"Location Reviews","tripadvisor.locations":"Location Search","tripadvisor.restaurants":"Restaurant Search","upwork.job":"Job Details","upwork.jobs":"Job Search","upwork.filters":"Search Filters","walmart.product":"Product Details","walmart.productReviews":"Product Reviews","walmart.products":"Product Search","website.contentBulk":"Bulk Page Content","website.contacts":"Contact Details","website.crawl":"Crawl","website.dns":"DNS Records","website.dnssec":"DNSSEC Status","website.availability":"Domain Availability","website.report":"Domain Report","website.hosting":"Hosting Details","website.content":"Page Content","website.reverseDns":"Reverse DNS","website.sslCertificates":"SSL Certificates","website.structuredData":"Structured Data","website.subdomains":"Subdomains","website.techStack":"Tech Stack","website.tld":"TLD Details","website.tlds":"Top-Level Domains","website.urls":"URLs","website.whois":"WHOIS","workable.companyJobs":"Company Jobs","workable.job":"Job Details","workable.jobs":"Job Search","workday.companyLookup":"Career Site Lookup","workday.company":"Company Details","workday.companies":"Company Directory","workday.companyFilters":"Company Job Filters","workday.companyJobs":"Company Jobs","workday.countries":"Countries","workday.job":"Job Details","workday.jobSimilar":"Similar Jobs","xiaohongshu.noteComments":"Note Comments","xiaohongshu.note":"Note Details","xiaohongshu.autocomplete":"Search Suggestions","xiaohongshu.trending":"Trending Notes","xiaohongshu.trendingSearches":"Trending Searches","xiaohongshu.userFollowers":"User Followers","xiaohongshu.userFollowing":"User Following","xiaohongshu.user":"User Profile","xiaohongshu.users":"User Search","zillow.agent":"Agent Profile","zillow.agents":"Agent Search","zillow.propertiesBulk":"Bulk Property Details","zillow.propertyComps":"Comparable Homes","zillow.propertyValueHistory":"Home Value History","zillow.propertyAgent":"Listing Agent","zillow.autocomplete":"Location Autocomplete","zillow.propertiesByCoordinates":"Map Area Search","zillow.market":"Market Trends","zillow.propertiesNew":"New Listings","zillow.property":"Property Details","zillow.properties":"Property Search","zillow.propertiesByUrl":"Search by URL","zillow.propertyScores":"Walk and Transit Scores","google.aiMode":"AI Mode","google.webAiOverview":"AI Overview","google.webAutocomplete":"Autocomplete","google.forumPosts":"Forum Posts","google.webImages":"Image Search","google.newsArticles":"News Articles","google.placesDetails":"Place Details","google.placesPhotos":"Place Photos","google.placesReviews":"Place Reviews","google.placesSearch":"Places Search","google.webShopping":"Shopping Search","google.webShorts":"Short Video Search","google.webSearch":"Web Search"})[$parameter["resource"] + "." + $parameter["operation"]] || $parameter["operation"]) }}',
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
			...airbnbDescription,
			...aliexpressDescription,
			...ashbyDescription,
			...bingDescription,
			...bookingDescription,
			...chatgptDescription,
			...copilotDescription,
			...douyinDescription,
			...ebayDescription,
			...etsyDescription,
			...geminiDescription,
			...googleadsDescription,
			...googletrendsDescription,
			...greenhouseDescription,
			...leverDescription,
			...naukriDescription,
			...shopifyDescription,
			...similarwebDescription,
			...tiktokshopDescription,
			...tripadvisorDescription,
			...upworkDescription,
			...walmartDescription,
			...websiteDescription,
			...workableDescription,
			...workdayDescription,
			...xiaohongshuDescription,
			...zillowDescription,
			...googleDescription,
		],
	};
}
