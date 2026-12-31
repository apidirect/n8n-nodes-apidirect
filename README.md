<p align="center">
  <a href="https://apidirect.io"><img src="nodes/Apidirect/apidirect.svg" alt="API Direct" width="80" height="80"></a>
</p>

<h1 align="center">API Direct for n8n</h1>

<p align="center">
  The official n8n node for <a href="https://apidirect.io">API Direct</a>: search and monitor social media, news, and the web from your workflows.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/n8n-nodes-apidirect"><img src="https://img.shields.io/npm/v/n8n-nodes-apidirect?label=npm" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/n8n-nodes-apidirect"><img src="https://img.shields.io/npm/dm/n8n-nodes-apidirect" alt="npm downloads"></a>
  <a href="https://github.com/apidirect/n8n-nodes-apidirect/actions/workflows/ci.yml"><img src="https://github.com/apidirect/n8n-nodes-apidirect/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE.md"><img src="https://img.shields.io/npm/l/n8n-nodes-apidirect" alt="License: MIT"></a>
</p>

Built and maintained by the API Direct team. API Direct is a pay-as-you-go API for real-time data from 55 platforms, including Twitter/X, Facebook, Instagram, TikTok, YouTube, Reddit, Pinterest, Telegram, Twitch, Amazon, Walmart, eBay, Etsy, Shopify, Trustpilot, G2, Yelp, Tripadvisor, Airbnb, Booking.com, Zillow, Glassdoor, Indeed, Upwork, Crunchbase, Similarweb, Google Play, the App Store, Bing, ChatGPT, and Google, all through one key and one consistent interface. There are no subscriptions: you only pay for the requests you make.

**Contents:** [Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Usage](#usage) · [Compatibility](#compatibility) · [Support](#support) · [Changelog](#changelog)

## Installation

API Direct is a [verified community node](https://docs.n8n.io/integrations/community-nodes/installation/verified-install/). On n8n Cloud and current self-hosted versions, search for **API Direct** in the nodes panel and add it to your workflow; n8n installs it automatically.

On self-hosted n8n you can also install it manually: open **Settings → Community nodes**, choose **Install a community node**, and enter `n8n-nodes-apidirect`.

Full setup guide: [apidirect.io/docs/n8n](https://apidirect.io/docs/n8n).

## Credentials

1. Sign up at [apidirect.io](https://apidirect.io). New accounts get $5 of free credit, plus 50 free requests per endpoint per month.
2. Create an API key on the [API Keys](https://apidirect.io/dashboard/keys) page.
3. In n8n, create new **API Direct API** credentials and paste the key.

n8n tests the key automatically against the cheapest endpoint (`/v1/time`, $0.001). See [Authentication](https://apidirect.io/docs/authentication).

## Operations

One node, 55 resources, 524 operations:

| Resource | Operations |
|---|---|
| **Twitter/X** | Search Posts, Search Users, User Profile, User Tweets, User Followers, User Following, Verified Followers, User Replies, Tweet Details, Tweet Retweets, Tweet Quotes, Tweet Comments, Trends |
| **Facebook** | Page Details, Page Posts, Page Photos, Page Videos, Page Reels, Page Reviews, Group Details, Group Posts, Group Posts Search, Post Comments, Search Posts, Search Pages, Search Videos, Search Events, Search Locations, Ad Library Search, Ad Details, Ad Variations, Advertiser Search, Advertiser Targeting, Marketplace Search, Marketplace Category Listings, Marketplace Listing Details |
| **Instagram** | Search Posts, Search Users, User Profile, User Posts, Post Details, User Followers, User Following, User Stories, User Highlights, Highlight Stories, Post Comments, Comment Replies, Post Likes, Hashtag Posts |
| **TikTok** | Search Videos, Search Users, User Profile, Video Details, User Videos, User Likes, User Stories, User Followers, User Following, Video Comments, Comment Replies, Search Hashtags, Hashtag Details, Hashtag Videos, Music Details, Music Videos, Playlist Details, Playlist Videos, Top Ads Search, Ad Details |
| **YouTube** | Search Videos, Search Channels, Channel Details, Video Details, Video Comments, Channel Videos, Channel Shorts, Playlist Videos, Related Videos, Video Transcript |
| **Reddit** | Search Posts, Search Comments, Search Users, Search Subreddits, Post Details, Post Comments, Post Crossposts, User Profile, User Posts, User Comments, Subreddit Details, Subreddit Posts, Subreddit Rules, Trending Posts |
| **Threads** | Search Posts, Search Users, User Profile, User Posts |
| **Truth Social** | User Posts |
| **Bluesky** | Search Posts, Search Users, User Profile, User Posts, User Followers, User Following, User Likes, Post Details, Post Comments, Post Likes, Post Quotes, Post Reposts |
| **Substack** | Search Posts, Search Users, Search Publications, Search Notes, User Profile, User Posts, User Activity, Publication Details, Publication Posts, Publication Recommendations, Post Details, Post Comments, Post Likes, Note Details, Category Publications, Category Feed, Trending Posts |
| **Amazon** | Product Search, Product Details, Seller Profile, Seller Reviews, Seller Products, Best Sellers |
| **Trustpilot** | Company Reviews, Company Search, Category Companies, Category Newest, Category Details, Category Search, User Profile |
| **Google** | Web Search, AI Mode, News Articles, Forum Posts, Places Search, Place Details, Place Reviews, Place Photos, Image Search, Short Video Search, Shopping Search, Autocomplete, AI Overview |
| **G2** | Product Search, Product Details, Product Reviews, Review Details, Product Pricing, Product Features, Product Alternatives, Product Integrations, Category Products, Categories, Seller Search, Seller Details, Product Autocomplete |
| **Pinterest** | Pin Search, User Search, Board Search, Search Suggestions, Pin Details, Pin Comments, User Profile, User Boards, User Pins, Board Details, Board Pins |
| **Snapchat** | User Profile, User Stories, User Highlights, User Lenses, Trending Spotlight, Spotlight Details, Lens Directory, Lens Details |
| **Telegram** | Channel Details, Channel Posts, Channel Search, Post Details, Post Comments |
| **Quora** | Question Details, Question Answers, Question Followers, Question Comments, Answer Details, Answer Upvoters, Answer Comments, Comment Replies, Post Details, Post Comments, User Profile, User Answers, User Questions, User Posts, User Followers, User Following, User Spaces, User Topics, Topic Details, Topic Answers, Space Details, Space Posts, Space People |
| **Twitch** | Channel Search, Game Search, Top Games, Top Streams, Channel Details, Channel Stream, Channel Videos, Channel Clips, Channel Schedule, Game Details, Game Clips, Game Videos, Team Details |
| **Yelp** | Business Search, Area Search, Business Details, Business Reviews, Business Photos, Business Menu, Popular Dishes, Review Highlights, Find Business, Business ID Lookup |
| **Glassdoor** | Company Search, Company Details, Company Reviews, Company Jobs, Company Interviews, Company Salaries |
| **Indeed** | Job Search, Job Details, Company Search, Company Details, Company Reviews, Company Salaries, Salary Estimate |
| **Crunchbase** | Company Search, Investor Search, People Search, Funding Round Search, Acquisition Search, IPO Search, Event Search, Hub Search, School Search, News, Autocomplete, Company Lookup, Company Details, Company Lists, Person Details, Person Lists, Funding Round Details, Funding Round Investors, Acquisition Details, IPO Details, Fund Details, Event Details, Event Lists, Hub Details |
| **Google Play** | App Search, Search Suggestions, App Details, Bulk App Details, App Reviews, Similar Apps, App Data Safety, App Permissions, Developer Apps, Top Charts, Categories, Sitemap |
| **App Store** | App Search, App Details, Bulk App Details, App Reviews, Developer Apps, Top Charts, Categories, New Apps, Sitemap |
| **Capterra** | Product Search, Product Autocomplete, Product Details, Product Reviews, Product Pricing, Product Alternatives, Product Comparison, Category Products, Categories, Sitemap |
| **Product Hunt** | Posts, Post Details, Product Search, Product Reviews, User Search, User Profile, Topics, Topic Posts, Categories, Category Products, Collections, Collection Details, Discussions, Discussion Details |
| **Medium** | Article Search, User Search, Publication Search, Tag Search, User Profile, User Articles, User Top Articles, User Followers, User Following, Article Details, Article Content, Article Responses, Publication Details, Publication Articles, Tag Articles, List Details |
| **Airbnb** | Listing Search, Listing Details, Listing Reviews, Listing Calendar, Listing Host, Location Autocomplete |
| **AliExpress** | Product Search, Product Details, Product Reviews, Product Description, Product Shipping, Similar Products, Store Details, Deals |
| **Ashby** | Company Jobs, Job Details |
| **Bing** | Web Search, Image Search, Video Search, News Search, Shopping Search |
| **Booking.com** | Hotel Search, Hotel Details, Hotel Reviews, Hotel Availability, Destination Search |
| **ChatGPT** | Answer |
| **Copilot** | Answer |
| **Douyin** | Video Search, User Search, Video Details, Video Comments, Comment Replies, Related Videos, User Profile, User Videos, Trending Searches, Hashtag Details, Music Details |
| **eBay** | Item Search, Item Details, Sold Item Details, Seller Profile, Seller Items, Seller Sales, Daily Deals, Categories |
| **Etsy** | Listing Search, Listing Details, Listing Reviews, Shop Details, Shop Listings, Shop Reviews, Category Listings, Search Suggestions |
| **Gemini** | Answer |
| **Google Ads Transparency** | Advertiser Search, Advertiser Autocomplete, Advertiser Details, Advertiser Ads, Political Ads, Ad Details |
| **Google Trends** | Interest Over Time, Interest by Region, Related Queries, Trending Now, Realtime Trending, Autocomplete, Categories |
| **Greenhouse** | Company Jobs, Job Details |
| **Lever** | Company Jobs, Job Details |
| **Naukri** | Job Search, Job Details, Similar Jobs, Company Details, Company Jobs, Search Filters, Autocomplete |
| **Shopify** | Store Details, Store Products, Product Details, Product Recommendations, Store Collections, Collection Details, Collection Products, Store Search, Store Pages, Store Contacts |
| **Similarweb** | Website Traffic, Website Competitors, Similar Websites, Website AI Traffic, Company Details, Top Websites, Trending Websites, Website Categories, Search, Autocomplete, App Details, Top Apps, Trending Apps, App Categories, Technology Details, Browser Market Share, Device Market Share, Amazon Top Brands, Amazon Categories, SERP Volatility |
| **TikTok Shop** | Product Search, Product Details, Bulk Product Details, Product Reviews, Related Products, Categories, Category Products, Seller Search, Seller Profile, Seller Products, Best Sellers, Deals, Flash Sales, Recommended Products |
| **Tripadvisor** | Location Search, Hotel Search, Restaurant Search, Attraction Search, Location Details, Location Photos, Location Reviews |
| **Upwork** | Job Search, Job Details, Search Filters |
| **Walmart** | Product Search, Product Details, Product Reviews |
| **Websites** | Page Content, Bulk Page Content, Crawl, URLs, Structured Data, Contact Details, Tech Stack, Domain Report, WHOIS, DNS Records, Reverse DNS, Hosting Details, DNSSEC Status, SSL Certificates, Subdomains, Domain Availability, Top-Level Domains, TLD Details |
| **Workable** | Job Search, Company Jobs, Job Details |
| **Workday** | Company Directory, Career Site Lookup, Company Details, Company Jobs, Company Job Filters, Job Details, Similar Jobs, Countries |
| **Xiaohongshu** | User Search, Note Details, Note Comments, User Profile, User Followers, User Following, Trending Notes, Trending Searches, Search Suggestions |
| **Zillow** | Property Search, Map Area Search, Search by URL, New Listings, Property Details, Bulk Property Details, Comparable Homes, Listing Agent, Walk and Transit Scores, Home Value History, Agent Search, Agent Profile, Market Trends, Location Autocomplete |

Most list operations also support an optional AI sentiment analysis field (`Get Sentiment`) that adds emotion, polarity, and intensity scores to each result.

## Usage

- **Pagination**: list operations take a `Page` or `Pages` field instead of cursors. Where the API fetches multiple pages server-side in one call (`Pages`), each page is billed as one request, so `Pages: 3` costs three times the per-page price. See [Pagination](https://apidirect.io/docs/pagination).
- **Output**: list operations return one item per row. Operations added from 0.11.0 on return the whole answer as one item where it carries more than the list (a second list, totals, or details of the thing you asked about), so nothing is dropped. Add a Split Out node to work on its rows.
- **Pricing**: every operation's description shows its price ($0.001 to $0.0375 per request or page). There are no subscriptions or monthly minimums. See [Pricing](https://apidirect.io/docs/pricing).
- **Boolean search**: search operations pass your query to each platform's own search engine, so exact phrases, `OR`, exclusions and grouping work where the platform supports them. See [Boolean search](https://apidirect.io/docs/boolean-search).
- **Dependent IDs**: some Facebook operations need IDs returned by others. For example, `Page Details` returns the `page_id`, `delegate_page_id`, and `reels_page_id` used by the page posts, videos and reels operations, and `Search Locations` returns the `location_id` used to filter post and event searches.
- **AI Agents**: the node can be attached to an n8n AI Agent as a tool, so the agent can pick an operation and search any platform on demand.

## Compatibility

Requires n8n 1.94.0 or later. Developed and tested against n8n 1.x.

## Support

- **Documentation**: [apidirect.io/docs](https://apidirect.io/docs/introduction), including [error codes](https://apidirect.io/docs/error-handling) and [rate limits](https://apidirect.io/docs/rate-limits).
- **Help, bug reports and feature requests**: email [support@apidirect.io](mailto:support@apidirect.io). Please include the resource and operation you used and the error message.
- **Security issues**: email [support@apidirect.io](mailto:support@apidirect.io) rather than opening a public issue.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full release history.

## License

[MIT](LICENSE.md) © API Direct
