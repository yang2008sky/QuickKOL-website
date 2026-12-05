# Twitch Followers List: Access and Creator Report Scope

Locate a channel’s own follower list, understand authorized access, and keep follows separate from live viewers and paid subscriptions.

![A streamer adjusts a microphone in a dark broadcast room with a monitor in front](../public/assets/blog/twitch-followers-list-creator-reporting.jpg)

To view your own Twitch followers, sign in on the web and open Creator Dashboard, then Community and Followers List. These accounts follow your channel. They are different from channels you follow, paid subscribers and viewers of a particular stream. A partnership report usually needs relevant aggregate observations rather than an entire personal list. Twitch’s official API places separate scope and identity requirements on access to individual follower records.

## Separate the relationships

“Twitch follow list” can refer to channels you follow or people following your channel. The first helps organize creators you want to watch; the second records incoming follower relationships. Paid subscriptions have their own benefits and measurement, so they cannot be inferred from follows. When a brand brief requests “follower data,” specify the object: cumulative channel followers, changes during the campaign, or viewing performance for the stream.

A channel with many followers has not necessarily shown the sponsored segment to all of them. A stream may attract viewers who do not follow, while existing followers may be offline. Buying an opportunity to explain a product live calls for stream timing and relevant viewing information. The [sponsored stream window guide](/blog/twitch-statistics-live-sponsor-window/#answer) explains why whole-stream, segment and cumulative-channel numbers cannot be treated as the same delivery result.

## Open the owner’s list

Twitch’s [Creator Dashboard guide](https://help.twitch.tv/s/article/creator-dashboard?language=en_US) documents Community → Followers List. Sign in with the correct broadcaster account on the web, open the dashboard, expand Community and locate the list. If navigation is collapsed, expand it first. Dashboard search or official help can relocate a missing entry. A direct URL disappearing from an old tutorial does not establish that the channel lost its followers.

Check the channel and record the observation time before deciding whether individual records are necessary. If the brand only needs follower-count movement around a partnership, ask the owner for aggregate values, the window and their source. Hide unrelated information during screen sharing. This route comes from official documentation; no creator dashboard was accessed and no personal list was inspected for this article.

If the mobile interface does not show the same entry, verify through the official web dashboard rather than downloading a follower viewer. If a different channel appears after sign-in, confirm the account and selected channel. If the entire dashboard fails, check platform status and basic browser issues. When only the list is empty, retain the displayed message and ask the owner to verify it instead of repeatedly authorizing new services to troubleshoot.

## Why an API may show totals

Twitch’s [Get Channel Followers documentation](https://dev.twitch.tv/docs/api/reference/channels/#get-channel-followers) says that specific follower information requires the moderator:read:followers scope and a token user who is the relevant broadcaster or a moderator for that channel. Without the scope or the required identity, the documentation says only the total may be returned. A total with no individual entries must not automatically be interpreted as zero followers or a damaged dataset.

The reference also specifies a maximum of 100 items per page and cursor-based pagination. The first page is not a complete list, and relationships can change while pages are being read. A brand report rarely needs those individual rows. Do not ask a creator to paste an access token into a conversation. If an authorized integration is necessary, a technical owner should handle permissions and pagination through the official documentation. This reference is not an executable follower-export tool.

## Describe follower change

Suppose a channel records 12,000 follows before a partnership and 12,180 seven days later. The difference is 180: net change within that window. It does not reveal gross new follows, because some users may also have unfollowed. These are teaching figures, not observations of a real channel. Retain both reading times and avoid subtracting an approximate public display from a differently defined precise field.

Next record other events in the window: different games, an event appearance, traffic from another channel or other distribution. Preserve them as explanatory conditions instead of attributing all 180 follows to the brand. If the next partnership will test another explanation format, compare a defined content task and observation window. Net growth should not become the only formula for pricing the creator.

## Views, follows and subs

[Twitch’s API directory](https://dev.twitch.tv/docs/api/reference/) treats followed channels, channel followers, chat users, streams and subscriptions as different resources. That structure is a useful reminder that one list does not answer every audience question. An account connected to chat is not a direct measurement of attention to a sponsored explanation. A subscriber-ranking figure is not the number of concurrent viewers at a particular moment.

A partnership handoff can therefore keep four separate lines: work and stream time; relevant viewing fields; follower-count observations; and whether subscription information belongs in scope. Write unavailable or not provided when permission or evidence is absent, rather than entering zero. For subscriber rankings or navigation to channels you follow, use the [Twitch subscription and following-list guide](/blog/twitch-subscriber-leaderboard-following-list/#answer) instead of authorizing an unfamiliar service just to find an entry point.

## Finish with a readable report

The final report should let another colleague identify the channel, open the work and understand each source and unresolved question. Separate original records from interpretation. If a later reading changes a value, add an observation rather than replacing the first one. This preserves both change and what the team actually knew when it decided.

Use follow relationships for reasonable creator research: recovering content, understanding a channel’s positioning and deciding whether an inquiry is worthwhile. A partnership recommendation still needs work showing how the creator explains a product, whether the live format fits and which scope the creator is willing to consider. A list can organize research; it cannot replace the work or a clear commercial brief.

## Research date and scope

Twitch dashboard guidance and API requirements reviewed December 5, 2026. No account was connected or personal list exported. Arithmetic is hypothetical; this is not a live ranking or automatic detection service.

- [Twitch: Creator Dashboard](https://help.twitch.tv/s/article/creator-dashboard?language=en_US)
- [Twitch: channel followers API](https://dev.twitch.tv/docs/api/reference/channels/#get-channel-followers)
- [Twitch: API directory](https://dev.twitch.tv/docs/api/reference/)
