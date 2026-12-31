# Changelog

All notable changes to `n8n-nodes-apidirect` are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.11.1] - 2026-12-31

### Changed

- 51 list operations added in 0.11.0 return one item per row, as every other list operation does (they returned the whole answer as one item): AliExpress (3), Booking.com (2), Douyin (1), eBay (1), Etsy (3), Facebook Marketplace (2), Google Ads Transparency (2), Google Trends (3), Naukri (2), Shopify (4), Similarweb (3), TikTok Shop (5), Walmart (2), Websites (3), Workday (4), YouTube (5) and Zillow (6).

### Fixed

- 29 operations added in 0.10.0 returned one inner list of the answer in place of the answer itself (Crunchbase Company Details returned only the company's facet IDs). They now return the whole answer: Crunchbase Company, Person, Funding Round, Acquisition, IPO, Fund, Event and Hub Details; Quora Question, Answer, Post, Topic and Space Details and User Profile; Google Play App Details and App Data Safety; Indeed Company Details and Salary Estimate; Product Hunt Post, Collection and Discussion Details, User Profile and Category Products; Twitch Game and Team Details; G2 Seller Details; Medium List Details; Snapchat User Highlights; Facebook Advertiser Targeting.
- Product Hunt Product Reviews returns the reviews (it returned the rating breakdown), and Quora Question Answers returns the answers (it returned the related questions).

## [0.11.0] - 2026-12-31

### Added

- 27 new resources with 189 operations: Airbnb (6), AliExpress (8), Ashby (2), Bing (5), Booking.com (5), ChatGPT (1), Copilot (1), Douyin (11), eBay (8), Etsy (8), Gemini (1), Google Ads Transparency (6), Google Trends (7), Greenhouse (2), Lever (2), Naukri (7), Shopify (10), Similarweb (20), TikTok Shop (14), Tripadvisor (7), Upwork (3), Walmart (3), Websites (18), Workable (3), Workday (8), Xiaohongshu (9) and Zillow (14).
- Facebook gains 3 Marketplace operations: Marketplace Search, Marketplace Category Listings and Marketplace Listing Details.
- Google gains 5 operations: Image Search, Short Video Search, Shopping Search, Autocomplete and AI Overview.
- TikTok gains 2 ad operations: Top Ads Search and Ad Details.
- YouTube gains 5 operations: Channel Videos, Channel Shorts, Playlist Videos, Related Videos and Video Transcript.

### Changed

- The operations added in this release return one item per row only when the answer is that list and nothing else. Where the answer carries more (a second list, totals, details of the thing asked about), it comes back whole as one item, so nothing is dropped. Earlier operations return what they did before.
- G2 Review Details: a current example link in the URL description.

## [0.10.1] - 2026-12-26

### Added

- Threads Posts: a Sort By option (Most Recent or Relevance).

## [0.10.0] - 2026-12-23

### Added

- 15 new resources with 181 operations: G2 (13), Pinterest (11), Snapchat (8), Telegram (5), Quora (23), Twitch (13), Yelp (10), Glassdoor (6), Indeed (7), Crunchbase (24), Google Play (12), App Store (9), Capterra (10), Product Hunt (14) and Medium (16).
- Facebook resource gains 5 ad operations: Ad Library Search, Ad Details, Ad Variations, Advertiser Search and Advertiser Targeting.

## [0.9.5] - 2026-12-17

### Changed

- Operation descriptions show the new, lower prices on 63 operations across Amazon, Instagram, Reddit, Substack, Threads, TikTok, Trustpilot, Truth Social, Twitter and YouTube.
- Facebook Post Comments: the Post ID description says a reel or video takes its post_id or video_id.

## [0.9.4] - 2026-11-10

### Fixed

- Workflows saved before 0.9.3 keep their Substack Publication Posts Page setting. The node now has two versions (light versioning, since the node is declarative): version 1 keeps Page (a page number) and version 2 has Pages (number of pages to fetch). Existing nodes stay on version 1 and new nodes use version 2.

## [0.9.3] - 2026-11-05

### Changed

- Substack Publication Posts takes Pages (1-100, billed per page) in place of Page, and fetches up to 100 pages of 20 posts in one call.
- TikTok Search Videos: the Region description now asks for an ISO 3166-1 alpha-2 country code.

## [0.9.2] - 2026-10-19

### Changed

- Reddit Post Comments accepts up to 80 pages (about 4,000 comments per thread), up from 10.

## [0.9.1] - 2026-10-19

### Changed

- Threads Search Posts gains Pages (1-200, billed per page) and Threads User Posts gains Pages (1-60, billed per page).

## [0.9.0] - 2026-10-19

### Added

- Reddit resource gains 11 operations: Search Subreddits, Post Details, Post Comments, Post Crossposts, User Profile, User Posts, User Comments, Subreddit Details, Subreddit Posts, Subreddit Rules and Trending Posts.

### Changed

- Reddit Search Posts gains the Most Commented sort, an all-time Posted Ago option and Include NSFW; Search Comments gains a Subreddit filter; Search Users gains Pages (1-4, billed per page).

## [0.8.0] - 2026-10-13

### Added

- TikTok resource gains 14 operations: User Videos, User Likes, User Stories, User Followers, User Following, Video Comments, Comment Replies, Search Hashtags, Hashtag Details, Hashtag Videos, Music Details, Music Videos, Playlist Details and Playlist Videos.

## [0.7.0] - 2026-10-12

### Added

- Substack resource with 17 operations: Search Posts, Search Users, Search Publications, Search Notes, User Profile, User Posts, User Activity, Publication Details, Publication Posts, Publication Recommendations, Post Details, Post Comments, Post Likes, Note Details, Category Publications, Category Feed and Trending Posts.

## [0.6.2] - 2026-10-01

### Changed

- The node and credential icons are redrawn from the API Direct "A" logo as clean vector outlines (straight strokes, sharp corners, 1 KB path instead of 11 KB), in light and dark variants.

## [0.6.1] - 2026-10-01

### Changed

- The package is now maintained under the API Direct GitHub organization ([apidirect/n8n-nodes-apidirect](https://github.com/apidirect/n8n-nodes-apidirect)), and package.json lists API Direct as author.
- The node and credential icons now use the API Direct logo.
- The node subtitle now shows readable names, such as "Twitter: Search Posts", instead of raw values like "posts: twitter".

## [0.6.0] - 2026-10-01

### Added

- Reddit Search Posts: Posted Ago filter (past hour to past year).
- X Search Posts: Posted Ago, Start Date and End Date filters.

## [0.5.0] - 2026-09-17

### Added

- Bluesky resource with 12 operations: Search Posts, Search Users, User Profile, User Posts, User Followers, User Following, User Likes, Post Details, Post Comments, Post Likes, Post Quotes and Post Reposts.

### Changed

- Instagram User Followers description updated to match the API.

## [0.4.0] - 2026-09-09

### Added

- Trustpilot resource with 7 operations: Company Reviews, Company Search, Category Companies, Category Newest, Category Details, Category Search and User Profile.

### Changed

- Page caps updated to match the API.

## [0.3.0] - 2026-09-03

### Added

- Nine Instagram operations: User Followers, User Following, User Stories, User Highlights, Highlight Stories, Post Comments, Comment Replies, Post Likes and Hashtag Posts.

## [0.2.0] - 2026-09-01

### Added

- Amazon resource with 6 operations across 24 marketplaces: Product Search, Product Details, Seller Profile, Seller Reviews, Seller Products and Best Sellers.

## [0.1.3] - 2026-08-18

### Fixed

- Codex metadata fixes requested by the n8n review: fully qualified node identifier and valid category names.

## [0.1.2] - 2026-08-14

### Changed

- AI Mode now uses POST, so it supports full 12,000-character prompts.
- Facebook sort options are dropdowns.
- Clearer TikTok publish-time labels.
- Neutral defaults for optional filters.

### Fixed

- Corrected billing wording in operation descriptions.

## [0.1.1] - 2026-08-14

### Fixed

- Resource options restructured for n8n community package scanner compliance.

## [0.1.0] - 2026-08-14

### Added

- Initial release: 9 resources and 58 operations, API key credential with a connection test, AI sentiment analysis fields, and support for use as an AI Agent tool.

[Unreleased]: https://www.npmjs.com/package/n8n-nodes-apidirect?activeTab=versions
[0.6.2]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.6.2
[0.6.1]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.6.1
[0.6.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.6.0
[0.5.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.5.0
[0.4.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.4.0
[0.3.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.3.0
[0.2.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.2.0
[0.1.3]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.1.3
[0.1.2]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.1.2
[0.1.1]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.1.1
[0.1.0]: https://www.npmjs.com/package/n8n-nodes-apidirect/v/0.1.0
