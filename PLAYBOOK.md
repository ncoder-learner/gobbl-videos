# Gobbl daily videos: rulebook

Goal: more views per video on Instagram `gobblofficial` and the Gobbl YouTube channel. Quality beats quantity. Three good videos beat four with a bad one.

## Setup
`bash setup.sh` installs everything. Then work in a new folder at the repo root for each video, named `dMMDD-name`. Folders must sit at the root because pages load `../kit/assets`.

## Formats, ranked by real Instagram views, Dec 23 to 26 2026
| Format | Views | Notes |
|---|---|---|
| Quiz, cutting puzzle, 3 cuts 1 donut | 20000 in about 6.5 hours, Dec 26. The croissant follow up got 2100 in about 70 minutes | BEST SO FAR. One food, one impossible sounding question, timer. Example `d1226-donutcuts` |
| Quiz, which one has more food | 1662 to 2050 | best early hold on round 1, almost no shares |
| Count up, donuts in a coffee | 1920 | 36% skip, 32 likes |
| Skit, dog and cat | 1755 | 37% skip |
| What if an animal ate ONLY a food | 1407 to 1641 | the most shares, 7 to 10 on two of them |
| Debate, delete one food | 236 to 1503 | only works on a holiday or timely topic |
| Bait and switch elevator | 520 | flopped |
| True story hippo | 220 | flopped, 47% skip |
| App story, app demo, dev humor | 150 to 250 | bad for views. Only make as the daily CONVERT video, with a story hook |
## Daily schedule, set by Neal on Dec 27 at night. Overrides any older time or count in this file
One run at about 4 AM Phoenix does the whole day: trend research, all videos, then uploads and scheduling, all before Neal wakes up. On Dec 28 he agreed to this without an Allow tap. He gets every video in chat and can delete a post in Buffer before its time.
- Instagram slots: 9:30, 12:30, 15:30, 19:00. Four videos, one per slot. A slot counts as taken if a post is already within 60 minutes of it. Make only as many videos as there are free slots.
- YouTube: the best video through Buffer at 19:30, and at least 24 hours after the last Buffer YouTube post. The 9:30 video also goes to YouTube at 9:30 through Metricool, while fewer than 18 posts were published there this calendar month.
- Mix while CONVERT is paused: 3 REACH and 1 BRIDGE.
### PAUSED since Dec 30, 11:21 AM
Neal deleted the old AI reels from Instagram on Dec 30 around 11:48 AM, except 3 cuts 1 donut and 4 cuts 1 pizza, which he kept. Their numbers live only in history.json and LEARNINGS.md, so never delete those rows and never repost the videos.
Neal agreed to stop all test posts on Gobbl. Never post a test video to gobblofficial again. Tests start only after he makes a separate Instagram account and connects it to Buffer. Move the dates below to the day he connects it. Read LEARNINGS.md before every video and update it after every result.

### ONE CHANGE TEST, set by Neal on Dec 30. Starts with the Dec 31 run and ends Jan 10. Overrides the TEST PHASE below, the four slots above and the YouTube lines above
Neal's words: use these videos as research, change something in each new video and learn what works, so launch videos can use it. He feels four a day is flooding the account with slop.
- TWO videos a day, Instagram only, at 12:30 and 19:00. Do not fill 9:30 or 15:30. Two good ones or one good one, never filler.
- YouTube is off. On Dec 30 Metricool refused with "Metricool Free accounts can temporarily publish 4 YouTube videos a month" and Buffer refuses YouTube on the free plan. Do not schedule there until Neal says it is back.
- Every video is the same base: a food puzzle with one giant food, one task, a wrong answer, then the right one. That is the only format that ever broke out: 21,120, 7,219, 2,423 and 2,296 views. New puzzle each time, answer proven. No Doug, no wild cards, no skits.
- Each day's two videos are a pair, A and B. They differ in ONE thing only. Same length, voice, look, pace and kind of puzzle otherwise. Two days per question, and swap the slots on day two so time of day does not decide it.
| Days | Question | A | B |
|---|---|---|---|
| Dec 31, Jan 1 | Look | bright and clean like d1226-donutcuts | dark cinematic like d1229-bagel |
| Jan 2, 3 | Voice | narrator | no voice, big text and real sounds |
| Jan 4, 5 | Footage | animated | real footage Neal filmed, skip if he sent none |
| Jan 6, 7 | Ending | closes with the answer | ends on an unanswered question |
| Jan 8, 9 | Gobbl | no Gobbl | a Gobbl rating is the joke in the middle, no app screen, no download line |
- After each question, the winner becomes the default for all later videos.
- Judge at 24 hours or later, on skip rate first, then average SECONDS watched, then shares per 1,000 views. Never on percent watched, see LEARNINGS.md point 2: it made short weak videos look good. A wins only if both A videos beat both B videos. Otherwise write "no clear winner" and keep the old way. Never call a guess a finding.
- In history.json write: test question, side A or B, slot, watched percent, shares per 1,000, views, hours since posting.
- The run's last message opens with the test table so far, in plain words.
- On Jan 10 write RESULTS.md: what won, what was a tie, and 5 launch scripts for real Gobbl videos that use only what won. If Neal says Apple approved it earlier, write it that day.

### TEST PHASE, set by Neal on Dec 28. Runs until he says Taste Match is live, about Jan 11. Overrides the REACH and BRIDGE mix
Goal: find out which kinds of video pull views, so launch week uses only proven ones. No BRIDGE videos, no Taste Match, no download lines.
Four formats, one of each per day, and move each to a different slot every day so time of day does not decide the winner:
- A. Doug skit, 4 to 6 seconds, pattern `d1229-doug5`.
- B. Two food pick quiz, 8 to 12 seconds, hook like `d1227-berry`, but realistic food and the new lighting.
- C. Impossible food puzzle, one giant object and one task, like the donut, in the new look.
- D. Wild card taken from today's trend research.
Rules: change one main thing at a time inside a format. Write the format letter, slot and what is being tested in `history.json`.
Scoring: judge a video only after 24 hours. Record views, skip rate, average watch time divided by length, shares and comments. Use the median of a format, never one lucky hit. If Neal sends a retention graph, record seconds 1, 2, 3, 4 and the end.
After 4 videos of a format: if its median views are the lowest of the four, drop it and give the slot to a new format idea. Give the best format two slots.
Each run's final message starts with a scoreboard: format, videos so far, median views, median watched percent. Say "too early" below 3 videos.
On Jan 10 write `RESULTS.md`: the top 2 formats, the top 3 hooks, best slot, best length, and 5 ready launch ideas for Taste Match in the winning formats.
### Trend research, first job of every run
Find food videos blowing up right now: posted in the last 7 days, or a format clearly rising this week. Look in animated food, food puzzles and quizzes, food debates, what if food and animal skits, and food trends people are talking about. Use web search, public YouTube Shorts pages and trend reports. Write down real view counts and dates only when a page shows them, never a guess. Save the 5 best to `trends.json` with date, link, views if shown, why people stop, and the Gobbl version.
At least 2 of the day's videos must come from that list. Take the topic, question or format, never the footage, script, characters, audio or jokes. If a trend does not fit food, skip it.

## Daily mix, set by Neal on Dec 27: reach, bridge, convert. This replaces the old daily mix
Goal is app users, not views. One of each per day.
1. REACH. Views only. New food puzzle in the donut style, or a trailer or mystery. Gobbl 2 seconds at most. Judge by views. Never the same puzzle twice, answer proven by own computation and a source.
2. BRIDGE. A food argument or taste test the viewer joins, and Gobbl is how it gets settled: a duel, a rating, two people scoring the same food. Real app screens from `v14/ui` for about a third of the video. Judge by comments, shares and profile visits.
3. CONVERT. Opens with a curious or honest story, never a feature list, then the app is on screen for most of the video and it ends with one clear action. Low views are expected. Judge by installs and link clicks. Only true claims, only real screens, never invented users, reviews, numbers or results. Say Android only until iPhone is live.
PAUSED from Dec 27 until Neal says the new Gobbl version is live: no CONVERT videos and no "download Gobbl" lines anywhere. The Google Play version is old and iPhone is in review. Until then make 3 REACH and 1 BRIDGE a day. BRIDGE videos end with "send this to a friend and see if you match". Captions may say follow, nothing more. Do not mention Taste Match, a link, new features or dates until Neal sends the link. Do not show app screens in new videos, because the design is changing.
TASTE MATCH, the web game, details from Dec 27. NOT LIVE. Never post, show or mention the name or links until Neal himself says go.
- Links, use exactly as written because the ending is how visits are counted. Instagram: https://gobbl-501919.web.app/match/?from=instagram  YouTube: https://gobbl-501919.web.app/match/?from=youtube
- Players rate each food Nope, Meh, Good or Love, then see a match percent and their biggest disagreement.
- Foods for now: pizza, sushi, burger, mushrooms, tacos, oysters, fried chicken, dark chocolate, ramen, ice cream. They can still change, so do not show all 10 in one video before Neal confirms.
- BRIDGE videos use only foods from this list and the same four ratings, never a 0 to 10 score.
Evidence: Food Simp got 92.6M views from animated talking food and an estimated 8,000 monthly downloads. Sortd got 10K downloads from 2.84M views with founder demos.
Check `history.json` and never repeat an idea, animal, food pair or hook.

## Hook rules, from the first 3 seconds of 12 videos, Dec 27. Neal saw the retention graph drop in seconds 1 to 3 on chocolate, hamster, pizza, poison and The Last Slice. These override other hook advice
What held: videos where the viewer is already doing something in second 0. Lowest skip rates of all, 26.5% and 26.7%, both opened on a pick between two foods. Donut opened on a full task in 1.6 seconds and was watched 93% of its length.
What lost people:
- Hype before the task. "This chocolate bar breaks everyone's brain" spends 2 seconds saying nothing.
- Setup before the action. Poison needs 2.9 seconds of talking over a frozen picture.
- The same opening again. "What if an animal ate ONLY" and "Cut this with only N cuts" were seen too many times. Do not use either opening before Jan 10.
- A still first shot. All five held one picture for 1.3 seconds or longer. The trailer even went black at 1.5 seconds and kept 27% of its length on average.
Do this in every video:
1. The first sentence is a job for the viewer: follow it, pick one, find it, stop it. Under 1.2 seconds, 6 words or less. No "wait for it", no "breaks your brain", no "you won't believe".
2. Something is already moving in frame 0, and the job has started by 0.6 seconds.
3. Something important changes on screen by 1.0, 2.0 and 3.0 seconds. No black frames, no letterbox, no scene that starts empty.
4. Leaving early must cost the answer. The payoff is at the end, plus a second surprise that makes people rewatch.
5. Test: mute it and look at frames 0, 0.5, 1.0, 1.5, 2.0 and 3.0 side by side. If a stranger cannot say what to do by 0.5, or two frames in a row look the same, redo the opening.
6. Real test of these rules, meatball reel, Neal's Instagram graph after 45 minutes: about 76% left at 1 second, 57% at 2, 48% at 3, 31% at 4, then nearly flat and 19% at the end. The hook FAILED. A job in second 0 is not enough. Likely reasons, not proven: every object was small, 9 things on screen, and the bowls moved too fast to follow so people gave up at 3 to 4 seconds. The late half held, so the payoff was fine.
7. So: one or two huge objects that fill the frame, readable at phone size, at most one idea on screen. The task must feel easy at first. Never make the viewer fail before second 5. Next test of this: `d1227-melon`, a pick between two foods.
8. Berry reel `d1227-berry`, Neal's Instagram graph 3 hours after posting: about 91% left at 1 second, 77% at 2, 63% at 3, 55% at 4, 50% at 5, 45% at 7, 34% at the end. Meatball had 77, 57, 48, 31 and ended on 20. Two huge foods with one easy pick is the best hook measured so far. Use it as the default REACH opening, with a new question and new foods each time.
9. Its weak spot is seconds 1 to 3, where 28 points left. That is right after the first answer: "Wrong! It's the banana! Strawberries lied to you!" runs from 1.1 to 3.0 with no open question. Likely cause, not proven. So: ask the next question within 1 second of every answer, no joke line after the first answer, and have the second pair on screen by 2.0 seconds. Save jokes for after second 6.

## Look and voice, set by Neal on Dec 28. Overrides older style advice
He said the reels feel cheap, the voice does not sound right, and everything is too cartoony. Applies to every new video:
0. MAIN VOICE since Dec 29, 11:10 AM. Neal said to stop using his own voice and use a good free one instead. Overrides every other voice note in this file and any skill that says otherwise.
   - NEVER use the `neal-voice` skill or a clone of his voice in any Gobbl video, even though that skill's description says to use it for every video. Do not load it. It comes back only if Neal asks for it by name.
   - The narrator is Supertonic 3, voice 7, through `kit/voice.py`. It is free, runs on this machine, and uses no tokens, account or website. If Neal picks another voice, change `sid` there and write it here.
   - Use: `from voice import narrate` then `T, d = narrate('D/', [("line", extra_pause), (None, hold_seconds)], tail=.35)`. It writes voice.wav and timing.json with a start time for every word. Speed 1.06 is the default. Stay between 1.0 and 1.15. Fast cuts, not fast talking.
   - It makes several takes, listens to each and keeps the best. Every line prints a percent. Never ship one marked CHECK THIS LINE. Reword it.
   - Write lines the way a teenager talks, 3 to 18 words, with contractions. Say "one hundred", not "a hundred", which gets heard as 800.
   - Real feeling: `<laugh>`, `<breath>` and `<sigh>` can go inside a line and never show in captions. At most one or two per video.
   - No pitch shifting and no extra effects on the narrator. Kids and side characters may be shifted.
   - Pattern: `d1229-kevin2/voice.py`.
1. Other characters: use `say(text, sid, speed)` in `kit/voice.py`, or `kit/st.py`, the older Supertonic that Doug has always used, `say(text, sid, speed, steps)`. Voices 0 to 4 are women, 5 to 9 are men. Neal picked these on Dec 28: sid 7 for casual everyday lines, narrators, quizzes and Max. Sid 6 for serious or dramatic lines and Doug's deadpan. Sid 1 for Zoe, he has not judged that one. No pitch shifting, no `fx`, no Kokoro acting pass. Speed 1.0 to 1.2. Pattern: `d1229-doug/voice.py`, which also writes timing.json.
2. Look: `d1229-doug` is the reference. Dark real rooms, one warm light, one cool light, soft blurred background, film grain, real materials. Human characters with small calm eyes. No googly eyes, no faces on food, no sunburst backgrounds, no confetti.
3. Captions: plain white, 68px, up to 4 words, no thick outline, no bouncing.
4. Sound: room tone, foley, low tension bed. No cartoon pops, boings or bells.
5. Quizzes can stay, with realistic food in the same lighting instead of cartoon food.
6. New main format, from a Short his brother liked, youtube.com/shorts/3Dr3TowVe4U, 7.4M views in 4 days when checked: a group of friends in a disaster, one clueless friend who ruins it in deadpan, and everyone screams his name at the end. Ours is Doug, orange beanie, who eats something he should not. Always about food. Same friends every time: Max with the party hat or dark curly hair, Zoe with long dark hair, Doug. Never use the original channel's characters, names, scenes, lines or Roblox look.
7. These scenes render slowly, up to 20 minutes. Follow Slow renders under How to build one.

### Pace for skits, set by Neal on Dec 28 after the 16 second Doug cut. Overrides the 12 to 25 second length rule
He said it still sounds AI, needs a faster pace, more things happening, more funny moments, about 4 seconds of fast stuff.
- 4 to 6 seconds total. A new shot and a new gag every 0.3 to 0.7 seconds. No shot may only set something up.
- At most 5 short spoken lines, 1 to 3 words each. Sound effects and pictures carry the joke. Less speech also hides the AI voice.
- End on a blunt deadpan line after the biggest moment, then loop straight into frame 1.
- Pattern: `d1229-doug5`. `d1229-doug` is the slow 16 second version he did not like, use it only for its characters and lighting.

### Humanize every script, set by Neal on Dec 28. Applies to every voice and to captions
He said everything sounds AI. Do these in order before any voice is made:
1. Say what happens in plain words, like texting a friend. Then cut a third of it.
2. Give it a person: a reaction, an opinion or a small complaint. "So I got mad and looked it up." Small joke reactions are fine. Never invent facts, and never make up serious claims about Neal's life.
3. Mix lengths. A 2 word sentence next to a 12 word one. Leave some thoughts as fragments. "Nope. It's not."
4. Use contractions and one or two real spoken words like okay, so, wait, nah. Not in every line.
5. Cut anything that explains the joke, sums up, or sounds like an ad. No neat lists of three, no "not this, it's that", no hype.
6. Run `python3 kit/human.py script.txt`. It must print PASS. `kit/voice.py` refuses scripts that fail. A pass is the minimum: read it out in your head once more and ask if a 16 year old would say it to a friend.
Example, before: "Which one of these is actually a berry, the strawberry or the banana?" After: "Okay wait, is a strawberry even a berry? Nope. It's not. But a banana is, I'm serious. So I got mad and looked up pumpkins, and those are berries too. Who's in charge of this?"

## Script rules from Neal
- Frame 1 and the first line must be something crazy that stops a scroll. The first word starts at 0.0 seconds.
- Every sentence answers the one before it and opens a new question.
- Never give away the ending in the hook or the caption.
- Fast. No silent wait in the first 5 seconds. In a quiz the voice talks over the timer in round 1. Something new on screen every 1.2 seconds.
- Real emotion in the voice: shock, laughing, deadpan. Flat reads were rejected.
- Food related. In reach videos Gobbl appears for 2 seconds at most near the end, as a joke rating out of 10. Bridge and convert videos follow the daily mix.
- End so it loops into the first frame, or on something a person would send to one specific friend.
- 12 to 25 seconds for quizzes. Skits are 4 to 6 seconds.
- Quiz: start with the hardest puzzle. The Part 3 graph lost half its viewers in the first 7 seconds because it opened with an easy pizza question and a silent timer.
- What if: one real animal fact in the middle, then escalate to chaos, then a pun or reveal nobody expects. Neal rejected endings he had already seen elsewhere, such as cow turning into cowaski.

- Quiz engagement fix, Dec 26: four quizzes got 1662 to 3500 views but 0 comments and at most 21 likes each, because the video answers everything. Keep the fast first answer, then END on one last question that is not answered in the video. The last spoken line asks people to comment their number. The caption repeats that question. Give Neal the correct answer and a short proof in the final summary so he can reply to guesses. The unanswered question must have a real, checked answer.

## Never
- Unrelated optical illusions, green dot videos, weight loss, calorie targets, dieting, health claims for Gobbl.
- Real people, faces, copyrighted characters, brand logos, song lyrics, other people's footage. Naming a food brand in a true fact is fine.
- Any number or fact not checked with a web search today. Put the source link in history.json.
- Anything that tells people to feed a real animal something harmful. Animals are cartoons, and add a short line in the caption when the food is toxic to that pet.
- Mass produced copies. Each video needs its own setting, colors, characters, camera and music. YouTube treats near identical AI videos as spam.

## How to build one
Best examples to copy the structure from, not the content:
- `v10` poodle what if, 3D character, chaos, voice acting. `v8` flamingo.
- `v11` donut count up with physics. `v13` two character skit.
- `d1229-older`, `d1229-bagel` and `d1229-grapes`: the new look for quizzes, puzzles and stories. Real foods in `kit/pantry.js`, captions and grain in `kit/film.js` with `kit/film.html`, sound in `kit/foley.py`, Doug and friends in `kit/people.js`. `python3 kit/strip.py D` puts stills side by side.
- `d1230-eggs`, `d1230-steaks`, `d1230-fire` and `d1230-crab`: eggs that crack, a pan with a minute counter, fire, and a talking crab. Copy the parts, not the ideas. In a blast or soot gag, char only clothes, hair and food. Never darken a character's face.
- `v12` quiz in 2D: `scene.js` + `kit/render.py`. `v14` elevator plus real Gobbl screens in `v14/ui`.
Steps for folder D:
1. Write `D/voice.py` with `narrate` from `kit/voice.py`, see Look and voice point 0.
2. `python3 D/voice.py` makes voice.wav and timing.json. The old `mkspec.py`, `kit/audio.py` and am_fenrir way is retired.
3. `python3 asr/chk.py D/voice.wav`. If a word is misheard, respell or reword it and run again.
4. `D/main.js` draws with `kit/lib3d.js`, `D/ov.js` draws captions, `D/page.html` loads both. Expose `window.draw(t)`.
5. `D/sfx.py` writes `D/final.wav`: music, plus an effect on every cut and action. Voice stays clearly loudest. Never reuse the same track two days in a row.
6. Stills: `python3 kit/shoot3d.py D s 0,1.2,3` or `python3 kit/render.py D/scene.js D --stills 0,1.2,3`. LOOK at them. Check at least 15 moments. Fix clipped text, empty backgrounds, ugly hands, captions over the subject.
7. `bash finish.sh D "Output name"` renders, joins and runs the quality gate. Follow Slow renders below.
8. Look at `D/sheet.jpg`. A PASS from the script is not enough. Ask: would a stranger stop on frame 1? Is every second doing something? If not, fix it or drop the video.

### Slow renders
- Run every full render in the background. While it runs, do work that needs little CPU, such as the next video's fact checks, script and scene code. If nothing is left to do, wait for it.
- Only one full render at a time. The machine had 2 cores on Dec 29 and `finish.sh` already runs 2 render processes, so a second render slows both.
- Fix problems at the stills stage, because stills take seconds and a full render takes minutes. Take many times in one `shoot3d.py` call instead of one call per still.
- Still run every check, including all the stills, `asr/chk.py` and `qa.py`. Never lower the resolution or frame rate, or skip a check, to save time.

## Captions
Instagram: one curious line that does not spoil it, a blank line, a "send this to the friend who" line that fits, a blank line, 5 hashtags ending in #gobbl. YouTube title under 90 characters, curious, ends with #shorts. No em dashes. No parentheses.

## Posting with Buffer
Organization `6b30401de25ec2b7dc9ac8f7`. Instagram channel `6b30405201be4a856c10af0b`. YouTube channel `6b30407001be4a856c10b054`.
1. Copy the finished file to `/mnt/user-data/outputs/`, run `sync`, and get its exact size with `stat -c %s`. Call Buffer `upload_asset` with file name and size, then send it from the shell: `curl --fail-with-body -X PUT --data-binary "@FILE" "LINK"` with the link it returned, good for 30 minutes. The answer must say status ready. Neal allowed uploads.buffer.com on Dec 28. If it is blocked again, tell him to check Settings > Capabilities and use no other route. Never save the link in the repo. `upload_client_file` fails with code -32021, do not use it.
2. Instagram: `create_post`, mode customScheduled, schedulingType automatic, type reel, shouldShareToFeed true, isAiGenerated true. The voice is AI, and Instagram wants realistic AI audio labeled.
3. Times in America/Phoenix, offset -07:00: see Daily schedule.
4. Dec 29: Buffer answered "Automatic publishing to YouTube is not available on the Free plan right now". If it says so again, use Metricool below for the 19:30 Short, same video and time, still under 18 a month. YouTube: ONLY ONE Short per 24 hours on the free plan. Send the strongest video of the day at 19:30, type short, categoryId 24, madeForKids false, privacy public. More than one fails.
   Extra YouTube posts go through Metricool `createScheduledPost`, blogId 9211071, provider youtube, media = the `source` link that Buffer returned for the uploaded video.
   Finish all videos first, send them to him and save the source, then upload one at a time in slot order and schedule each one right after its upload. If an approval popup does appear and he denies it, do not send that video again. If he deleted a post, do not put it back.
5. Free plan holds 10 waiting posts per channel. Before posting, list the posts for today so nothing is posted twice.
6. Never buy credits, upgrade a plan, delete a post that is not from today's run, or post anywhere else.

## Stats
Metricool brand 9211071, metrics IGRE02 date, IGRE03 text, IGRE23 views, IGRE30 skip %, IGRE24 avg watch seconds, IGRE10 likes, IGRE07 comments, IGRE21 shares, IGRE12 saves. It updates about once a day. Good: under 35% skip and 1 share per 100 views.
