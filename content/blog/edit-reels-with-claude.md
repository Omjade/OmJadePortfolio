---
title: "How to edit Reels with Claude: the full workflow"
seoTitle: "How to Edit Reels with Claude: Full Workflow"
description: "How to edit Reels with Claude: what a Claude skill is, the steps from raw clip to finished video, a prompt to copy, what to check and where people get stuck."
category: build-in-public
hub: vibe-coding
primaryKeyword: edit reels with claude
secondaryKeywords: [how to edit reels with claude, claude video editing, claude reels editor, can claude edit video, claude code video editing, claude skills, claude skill for video editing, ai video editing, ai video editor, ai reels editing, edit instagram reels with ai, youtube shorts editing, vertical video, auto captions, caption style, remove silences, remove filler words, jump cuts, transcribe video, word level timestamps, whisper transcription, ffmpeg, remotion, video editing prompt, reels hook, reels safe zone, export settings for reels, talking head video, batch edit videos, video editing workflow]
geoKeywords: [AI Reels editing in India, AI video editing for creators in the USA, AI video editing for creators in the UK, AI video editing for creators in the UAE]
imageAlt: "Three vertical video frames with the middle one marked Edit, with Claude, YouTube and Instagram logos"
dek: "You can edit Reels with Claude when it is able to run code on your computer. Claude transcribes the clip, cuts silences, adds captions and renders the video with free tools such as ffmpeg. A skill gives it your style rules, so you don't explain them every time."
takeaways:
  - Claude doesn't edit video by itself. It runs tools like ffmpeg and follows your instructions.
  - A skill is a folder with instructions and files that Claude can use again and again.
  - Record clean audio first. No edit can fully rescue bad sound.
  - Always watch the finished video with sound before you post it.
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: Can Claude edit videos on a phone?
    a: This workflow needs a computer, because Claude has to run tools and work with large video files. You can record on your phone and edit on the computer.
  - q: Do I need to know how to code?
    a: You don't need to write code, but you do need to install a few free tools and follow setup steps. If a command window worries you, plan some extra time for the first setup.
  - q: Does it add music?
    a: Add music yourself, from a source you have the rights to use. Many people add it inside Instagram, where licensed tracks are available.
  - q: Is it faster than a normal editor?
    a: For repeated work in the same style, it can be. For a one-off creative edit, a normal editor may be quicker. Time both on one clip and decide.
  - q: "Which Claude app do I need for video editing?"
    a: "Use one that can run code and open files on your computer, such as Claude Code. A normal chat window can help with the script, the hook and the captions text, but it can not cut a large video file for you."
  - q: "Do my videos get uploaded to Claude?"
    a: "In this workflow, tools on your computer do the cutting and export. Claude works with the transcript and any frames you let it look at. Check the privacy settings of your account, and check where your transcription tool runs."
  - q: "Can I use the same workflow for YouTube Shorts and TikTok?"
    a: "Yes. All three use tall vertical video, so one clean export is a good start. Check the caption position in each app, because the buttons sit in different places."
  - q: "How long should a Reel be?"
    a: "As long as the idea needs, and no longer. For one tip, try to finish in under 45 seconds. Look at your own numbers to see where people leave, then cut that part shorter next time."
summary: "Give Claude clean footage, a clear style and one job at a time. Let it do the cutting, captions and export, and keep the story and the final look for yourself."
sources:
  - title: "Extend Claude with skills (Claude Code Docs)"
    url: https://code.claude.com/docs/en/skills
  - title: "ffmpeg"
    url: https://ffmpeg.org/
published: 2026-12-22
status: published
---

Editing is the part of making short videos that eats the evening. The recording takes ten minutes. The captions, cuts and exports take much longer. This is how you can edit Reels with Claude, hand over most of that work and still decide how the video looks.

## Can Claude really edit video?

Yes, with help. Claude itself reads and writes text. When it can run code, as it does in Claude Code, it can use video tools on your computer. It plans the edit, runs the tools and checks the result.

A **skill** makes this repeatable. It is a folder with instructions, templates and scripts. Claude opens it when the task fits, so your caption style and export settings are always the same.

### What Claude does and what you do

| Job | Claude | You |
| --- | --- | --- |
| Finding pauses and repeated takes | Yes | Approve the list |
| Captions | Yes | Read every word |
| Reframing and export | Yes | Watch the result |
| The idea and the hook | Can suggest | Decide |
| Taste, jokes and timing | Not reliable | Yes |

This table saves disappointment. Claude is good at patient, repeated work. It does not feel when a pause is funny. For **talking head videos**, where one person explains something to the camera, that split works well. For a music video or a fast travel edit, a normal editor is still the better tool.

If you wonder why this counts as an agent and not a chat, read [what an AI agent is](/blog/learn/what-is-an-ai-agent). Claude gets a goal, uses tools, checks the result and tries again.

## What do you need?

- A computer with [Claude Code](/blog/tutorials/how-to-use-claude-code), or another Claude app that can run code
- **ffmpeg**, the free tool that cuts and exports video
- **Python**, which many of the helper scripts use
- A vertical clip with clear sound

Two more tools are useful, but optional. A **transcription tool** such as Whisper turns speech into text with the time of each word. **Remotion** makes animated captions and graphics from code. Ask Claude to check what is already installed before you add anything.

### How should you set up your folders?

Keep every video in the same shape. Claude makes fewer mistakes when it never has to guess where a file is.

```
my-reel/
  raw/        the original clip, never changed
  work/       transcript, cut list, test renders
  final/      the finished video
  style.md    your caption and export rules
```

The most important rule is the first line. Tell Claude never to change anything in the raw folder. If an edit goes wrong, you can always start again.

### How do you record so that editing is easy?

- Put the microphone close to you. This matters more than the camera.
- Film vertically, with some empty space above your head and below your chin.
- Say the hook two or three times and choose the best one later.
- Clap once when you make a mistake. It is easy to see in the sound.
- Turn off fans and music. Clean sound also gives a better transcript.

## What are the steps from raw clip to Reel?

1. **Record.** Leave a second of silence at the start and end. If you make a mistake, pause and say the line again.
2. **Transcribe.** Claude creates a transcript with the time of every word.
3. **Cut.** It removes long pauses, repeated lines and filler words. These jump cuts keep the pace up.
4. **Reframe.** It keeps your face in the vertical frame.
5. **Caption.** It adds auto captions, a few words at a time, in your style, in time with your voice.
6. **Clean the sound.** It evens out the volume.
7. **Export.** It saves a vertical 1080 by 1920 file, ready to upload.

### Why does the transcript come first?

Because Claude can read text much better than it can watch video. With **word level timestamps**, each word has a start and an end time. Claude can then find a long pause, a filler word or a sentence you said twice, and turn it into exact cut points.

Ask to see a **cut list** first. It can look like this example:

```
KEEP    00:01.2 to 00:06.8   hook, take 2
REMOVE  00:06.8 to 00:09.1   pause
REMOVE  00:09.1 to 00:14.0   first try of the same line
KEEP    00:14.0 to 00:27.5   main point
```

You can fix the edit here with one sentence, such as "Keep the pause before the last line". No timeline, no dragging.

### Which export settings should you use?

| Setting | Use |
| --- | --- |
| Shape | 9:16, which is 1080 by 1920 |
| Format | MP4 with H.264 video and AAC sound |
| Frame rate | The same as your recording |
| Quality | One export from the original file |

Every extra export lowers the quality a little. So make test versions small and fast, and make the full version only once.

## What should you say to Claude?

Be specific about the style, the length and what to leave alone. Here is a prompt to copy:

> Edit raw.mp4 into a vertical video of under 45 seconds. Keep the first line as the hook. Remove pauses longer than half a second and repeated takes. Add captions of one to three words, white with a green highlight, above the lower fifth of the frame. Don't change the order of my points. Show me the cut list before you render.

The last sentence saves the most time. Reading a cut list takes seconds. Watching a wrong render takes minutes.

### Three more prompts to copy

**For the hook:**

> Here is my transcript. Find the one sentence that would make a stranger stop scrolling. Show me three options, using my own words. Don't invent claims.

**For captions:**

> Make captions from the transcript. One to three words at a time. Highlight only the key word in each line. Check these names for spelling: [names]. List any word you are not sure about.

**For a check before export:**

> Take one frame from every five seconds and look at them. Tell me if a caption covers my face, runs off the screen or shows the wrong word. Fix it, then check again.

The last prompt turns Claude into its own first reviewer. It will not catch everything, so you still watch the video.

## What should you check before posting?

- Watch it once with sound and once without.
- Read every caption. Names and technical words are often wrong.
- Check that no cut changes what you meant.
- Make sure the captions are not hidden behind the app's buttons.
- Look at the first two seconds. Would you keep watching?

### Where should captions go?

Keep captions in the middle part of the screen, away from the top and well above the bottom. Instagram puts the name, text and sound at the bottom and the buttons on the right. Guides online give different pixel numbers for this safe zone, and the app changes. The reliable way is to upload a test as a draft and look at it on your phone.

Use thick letters, strong contrast and one highlight colour. Many people watch without sound, so for them the captions are the video.

## Where do people get stuck?

| Problem | What usually helps |
| --- | --- |
| Captions run late | Transcribe again after the cuts are made |
| Cuts feel too sharp | Keep a little more silence around each line |
| The video looks blurry | Export from the original file, not from a shared copy |
| Every video looks different | Put your rules into a skill, not into each prompt |

## Do you have to build the skill yourself?

You can. Start with one style and write down the rules you repeat most often. If you would rather start with ready-made styles, I sell the pack I made for this: ten styles plus a core editing skill. It is a one-time purchase, and the product page lists what you need before you buy.

If you want to see the styles first, they are in [the store](/store).

### How do you write a simple style file?

Start with ten lines in `style.md`. For example:

- Captions: one to three words, bold, white, key word in green.
- Position: middle of the frame, never over the face.
- Cuts: remove pauses over half a second, and leave a short breath between ideas.
- Zoom: a small zoom on key points only, not on every line.
- Sound: even volume, no music.
- Always show the cut list before rendering.
- Never change the raw file.

Each time you correct Claude twice for the same thing, add a line. After a few videos, the file knows your taste, and that file is the start of your own Claude skill.

## Can you edit many videos at once?

Yes, but only after one works from start to finish. Then put five clips in five folders and ask Claude to prepare all the cut lists. Approve them together, and let it render while you do something else. Watch every finished video. Batch editing saves time on the work, not on the responsibility.

A good first goal is one clip this week. Use a short one, follow the steps above and write down how long each part took. If you are still choosing an assistant, see [how Claude compares with ChatGPT, Gemini and Perplexity](/blog/tools/chatgpt-vs-claude-vs-gemini-vs-perplexity).
