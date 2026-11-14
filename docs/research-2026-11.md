# Research behind the rules (November 2026)

Four research passes on 2026-11-15. Claims marked (checked) were confirmed against the source. Everything else is practitioner opinion or one source's figure, so treat it as a starting point and re-test it against our own analytics.

## Platforms and what they reward
- YouTube Shorts "Stayed to watch" = "the percentage of times viewers stayed to watch past the initial seconds of a Short" (checked). https://support.google.com/youtube/answer/12220281
- Since 31 Mar 2025, every Shorts start and replay counts as a view. https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted
- Instagram (Mosseri, Jan 2025): "The top three signals ... are watch time, likes and sends". Sends weigh more for non-followers (checked). https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/
- Instagram "Reels skip rate" = share of views skipped within the first 3 s. https://developers.facebook.com/blog/post/2025/12/03/instragram-api-updates/
- YouTube "inauthentic content" (renamed 15 Jul 2025) targets "mass-produced or repetitive" content. AI tools are allowed, but realistic synthetic content must be disclosed (checked). https://www.searchenginejournal.com/youtube-monetization-update-spam-not-reaction-channels/550755/
- In 2026 YouTube removed large AI channels and demonetised some animation channels. https://tubefilter.com/2026/01/29/youtube-ai-slop-channel-crackdown-bans/ ; https://www.creatorhandbook.net/youtube-demonitizes-popular-animated-channels/
- Meta demotes unoriginal reposts (Jul 2025) and engagement bait. https://techcrunch.com/2025/07/14/following-youtube-meta-announces-crackdown-on-unoriginal-facebook-content ; https://about.fb.com/news/2017/12/news-feed-fyi-fighting-engagement-bait/

## Comparable channels (vidIQ public stats, 11-14 Nov 2026)
- Zack D. Films: 29.7M subscribers. Median Short 0:35 over 48 Shorts, median views about 6.5M (checked). Narrated, no recurring cast.
- History Bypass: about 3 Shorts a day, median 52.6K. Simple History: median 48.8K, range 6.5K-1.3M. Volume does not lift the median.
- OverSimplified and History Matters: character comedy, but long-form only. Life Noggin: a mascot alone stalled (no uploads since Mar 2026).
- 7-Second Riddles: 3.87M subscribers, median 2.6K views on compilations. Riddle compilations are saturated.
- "[NO AI]" titles are being used as a selling point (Animated History).
- Gap: character comedy plus a true fact in under 40 s.

## Script and comedy
- No pause before punchlines in 20 recorded joke performances (Attardo & Pickering, Humor 24(2), 2011). https://doi.org/10.1515/HUMR.2011.015
- Sharing is driven by positive emotion plus information, with low branding (Tellis et al., J. Marketing 2019).
- Reuters DNR 2025: 58% are worried about telling true from false online. Accuracy and transparency build trust.
- No primary source supports any "hook in 1.3 s" style statistic. Those were left out.

## Animation and visuals
- Palette contrast (computed): ink on night 1.41:1, stamp on paper 3.32:1, paper on night 10.98:1, lamp on night 7.91:1.
- Remotion spring defaults are mass 1, damping 10, stiffness 100. Increasing damping removes the bounce (checked). https://www.remotion.dev/docs/spring
- Cut cadence: 50 top talking-head TikToks averaged about one cut every 2.7 s. Medium cut rates beat low for completion and rewatch, and the gain eroded at high rates (Dost & Huang, Marketing Trends Congress 2026; live action, small sample).
- Duolingo drives 20+ visemes automatically from phoneme timing. Rhubarb Lip Sync outputs mouth shapes A-F (+G, H, X). https://blog.duolingo.com/world-character-visemes ; https://github.com/DanielSWolf/rhubarb-lip-sync

## Voice and sound
- Chatterbox: "As of August 2026, Chatterbox is retired research and is no longer maintained." MIT licence. Defaults are exaggeration 0.5 / cfg 0.5. For drama, use cfg about 0.3 and exaggeration 0.7 or higher. Turbo supports [laugh]/[chuckle] but does not accept exaggeration or cfg_weight. Output carries the Perth watermark (checked). https://github.com/resemble-ai/chatterbox
- Kokoro voice grades: am_puck, am_michael and am_fenrir C+; bm_fable and bm_george C; am_onyx and bm_daniel D (checked). https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md
- IndexTTS-2.5 (10 Aug 2026) has the best emotion control, but commercial use needs bilibili's permission (checked). https://github.com/index-tts/index-tts
- Higgs Audio is non-commercial. Dia and Orpheus are Apache-licensed and possible sources for reaction sounds.
- Loudness: master at -14 LUFS integrated and -1 dBTP (common guidance; YouTube normalises to about -14).
- Pixabay is not CC0. BBC RemArc is personal and educational use only. Sonniss GDC bundles are royalty-free for commercial use.
