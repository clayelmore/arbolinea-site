// Your words: every word the page shows that is content. Classic script, read by words-app.js.
// Words and their sources: docs/superpowers/specs/2026-12-03-your-words-research/words-ledger.md
// Setup steps and their sources: .../setup-ledger.md. The data test keeps this file and the ledgers in step.
window.WORDS = {
  groups: [
    { id: "ai", name: "Words AI reaches for", intro: "AI writing tools reach for these words much more than people do.", refs: ["wiki", "kobak"] },
    { id: "office", name: "Office words", intro: "Plain language guidelines suggest a simpler word for each of these.", refs: ["plain"] }
  ],
  words: [
    { id: "delve", group: "ai", word: "delve", phrase: "delve into", sentence: "Let's delve into the survey results before Friday.", choices: ["dig into", "look at", "go through"], sources: ["wiki", "kobak"] },
    { id: "underscore", group: "ai", word: "underscore", phrase: "underscores", sentence: "The delay underscores the need for a backup supplier.", choices: ["shows", "points to", "is a reminder of"], sources: ["wiki", "kobak"] },
    { id: "showcase", group: "ai", word: "showcase", phrase: "showcase", sentence: "The demo will showcase the new reporting screen.", choices: ["show", "walk through", "show off"], sources: ["wiki", "kobak"] },
    { id: "foster", group: "ai", word: "foster", phrase: "foster", sentence: "We want to foster better teamwork between the two offices.", choices: ["build", "encourage", "grow"], sources: ["wiki", "kobak"] },
    { id: "leverage", group: "ai", word: "leverage", phrase: "leverage", sentence: "We can leverage last year's training videos.", choices: ["use", "reuse", "build on"], sources: ["wiki", "kobak"] },
    { id: "intricate", group: "ai", word: "intricate", phrase: "intricate", sentence: "The approval process is more intricate than it looks.", choices: ["complicated", "involved", "confusing"], sources: ["wiki", "kobak"] },
    { id: "pivotal", group: "ai", word: "pivotal", phrase: "pivotal to", sentence: "Your feedback was pivotal to the redesign.", choices: ["key to", "central to", "a big part of"], sources: ["wiki", "kobak"] },
    { id: "testament", group: "ai", word: "testament", phrase: "is a testament to", sentence: "The launch is a testament to the team's hard work.", choices: ["shows", "reflects", "is the result of"], sources: ["wiki"] },
    { id: "tapestry", group: "ai", word: "tapestry", phrase: "a rich tapestry of", sentence: "The city is a rich tapestry of cultures.", choices: ["a mix of", "home to many", "full of different"], sources: ["wiki"] },
    { id: "landscape", group: "ai", word: "landscape", phrase: "landscape", sentence: "The hiring landscape has changed since last year.", choices: ["market", "picture", "scene"], sources: ["wiki", "kobak"] },
    { id: "realm", group: "ai", word: "realm", phrase: "In the realm of", sentence: "In the realm of customer support, speed matters most.", choices: ["In", "When it comes to", "For"], sources: ["kobak"] },
    { id: "crucial", group: "ai", word: "crucial", phrase: "It is crucial that we", sentence: "It is crucial that we finish testing first.", choices: ["We have to", "We need to", "It's important that we"], sources: ["wiki", "kobak"] },
    { id: "enhance", group: "ai", word: "enhance", phrase: "enhance", sentence: "The update will enhance the search page.", choices: ["improve", "upgrade", "clean up"], sources: ["wiki", "kobak"] },
    { id: "robust", group: "ai", word: "robust", phrase: "robust", sentence: "We need a robust plan for the move.", choices: ["solid", "strong", "detailed"], sources: ["wiki"] },
    { id: "seamless", group: "ai", word: "seamless", phrase: "seamless", sentence: "The switch should be seamless for customers.", choices: ["smooth", "easy", "painless"], sources: ["kobak"] },
    { id: "comprehensive", group: "ai", word: "comprehensive", phrase: "comprehensive", sentence: "Here is a comprehensive overview of the plan.", choices: ["full", "complete", "detailed"], sources: ["kobak"] },
    { id: "utilize", group: "office", word: "utilize", phrase: "utilize", sentence: "Please utilize the new form.", choices: ["use", "fill out", "start using"], sources: ["plain"] },
    { id: "facilitate", group: "office", word: "facilitate", phrase: "facilitate", sentence: "Maria will facilitate the meeting.", choices: ["run", "lead", "host"], sources: ["plain"] },
    { id: "commence", group: "office", word: "commence", phrase: "commence", sentence: "Work will commence on Monday.", choices: ["start", "begin", "kick off"], sources: ["plain"] },
    { id: "endeavor", group: "office", word: "endeavor", phrase: "endeavor to", sentence: "We will endeavor to reply within a day.", choices: ["try to", "aim to", "do our best to"], sources: ["plain"] },
    { id: "in-order-to", group: "office", word: "in order to", phrase: "in order to", sentence: "We moved the meeting in order to fit everyone in.", choices: ["to", "so we could", "so we'd"], sources: ["plain"] },
    { id: "at-present", group: "office", word: "at the present time", phrase: "At the present time", sentence: "At the present time, we have no update.", choices: ["Right now", "For now", "So far", "As of today"], sources: ["plain"] },
    { id: "assist", group: "office", word: "assist", phrase: "assist with", sentence: "Can you assist with the setup?", choices: ["help with", "give me a hand with", "pitch in on"], sources: ["plain"] },
    { id: "prior-to", group: "office", word: "prior to", phrase: "prior to", sentence: "We need the numbers prior to the meeting.", choices: ["before", "ahead of", "by"], sources: ["plain"] }
  ],
  sound: [
    { id: "often", label: "Words or phrases I use a lot", hint: "For example: here's the thing, quick question" },
    { id: "signoff", label: "How I usually sign off", hint: "For example: Thanks, Dana" },
    { id: "never", label: "Words I would never use", hint: "For example: synergy" }
  ],
  tools: [
    { id: "claude", name: "Claude", ways: [
      { title: "The quick way, one setting", steps: [
        { text: "On a computer, click your initials in the lower left corner, then select Settings.", refs: ["claude-prefs"] },
        { text: "Select Your Claude. In the older layout, select Account.", refs: ["claude-prefs"] },
        { text: "Under Instructions, paste your words. In the older layout, the box is called Instructions for Claude. Your words apply to all your chats.", refs: ["claude-prefs"] }
      ] },
      { title: "The full way, a voice skill", download: "skill", note: "Do this on a computer. On Team and Enterprise plans, skip step 1. Your owner's settings decide whether you can add skills.", steps: [
        { text: "Open Settings, then Capabilities. Make sure Code execution and file creation is on. In the updated layout, it is called Create and edit files.", refs: ["claude-skills"] },
        { text: "Download your words as a skill file below. Put the SKILL.md file in a folder named my-voice, and zip the folder.", refs: ["claude-skills"] },
        { text: "Click Plugins in the sidebar, or go to claude.ai/plugins. Click Add, then Upload plugin (or Upload skill, if you see it), and choose your ZIP file. Then make sure the skill is turned on.", refs: ["claude-skills", "claude-docs"] }
      ], other: { text: "If your sidebar says Customize, step 3 is different. Go to Customize, then Skills. Click the plus button, then Create skill, then Upload a skill, and choose your ZIP file.", refs: ["claude-skills"] } }
    ] },
    { id: "chatgpt", name: "ChatGPT", ways: [
      { title: "The quick way, one setting", steps: [
        { text: "On a computer, open Settings, then Personalization. Under Custom instructions, select ChatGPT. If asked, select Enable custom instructions.", refs: ["chatgpt-ci"] },
        { text: "Paste your words into ChatGPT instructions, then select Save. On the Free and Go plans, the limit is 1,500 characters.", refs: ["chatgpt-ci"] }
      ], other: { text: "In the phone app, open Settings, then Customize ChatGPT. Make sure Enable customization is on, and paste your words into the Custom Instructions field. The same limit applies.", refs: ["chatgpt-ci"] } },
      { title: "The full way, a project for your writing", steps: [
        { text: "On the web, hover over Projects in the sidebar and select the plus icon for New project. Name it and select Create project.", refs: ["chatgpt-projects"] },
        { text: "Open the project. Select the more options menu (the three dots) in the upper-right corner, then Project settings.", refs: ["chatgpt-projects"] },
        { text: "Paste your words into the Instructions field, and select Save if you see it. Your words apply only to chats in that project, and they override your custom instructions.", refs: ["chatgpt-projects"] }
      ] }
    ] },
    { id: "copilot", name: "Copilot", ways: [
      { title: "The quick way, one setting", steps: [
        { text: "In Copilot Chat, select Settings and more at the top right, then Chat settings.", refs: ["copilot-ci"] },
        { text: "Select Personalization. On the Custom instructions tile, select Edit instructions.", refs: ["copilot-ci"] },
        { text: "Paste your words, then select Save instructions.", refs: ["copilot-ci"] }
      ] },
      { title: "The full way, a voice skill", note: "Skills need Microsoft Copilot (Premium). They are not in Copilot Chat (Basic).", steps: [
        { text: "In Copilot Chat, describe the skill you want. Ask: \"Make a skill called my-voice. Use it whenever I ask you to write or rewrite something for me. Follow the voice and taste list below, and before you finish, check the draft against it.\" Paste your voice list and your words below it.", refs: ["copilot-skills"] },
        { text: "In the skill builder, review the name, description, and instructions. Fix anything vague.", refs: ["copilot-skills"] },
        { text: "Save the skill. Copilot can use it on its own when it fits. To turn that off, open Plugins (or Agents & Skills, if you see that name), select the skill, and turn off automatic use.", refs: ["copilot-skills", "copilot-plugins"] }
      ] }
    ] }
  ],
  skill: {
    name: "my-voice",
    description: "Use whenever I ask you to write or rewrite something for me, so it sounds like me. Follow my word list, and check the draft against it before you finish."
  },
  sources: [
    { id: "wiki", label: "Wikipedia", title: "Wikipedia, \"Signs of AI writing\" (WikiProject AI Cleanup)", url: "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing" },
    { id: "kobak", label: "Kobak and others", title: "Kobak et al., \"Delving into LLM-assisted writing in biomedical publications through excess vocabulary,\" Science Advances, 2025", url: "https://www.science.org/doi/10.1126/sciadv.adt3813",
      data: { label: "Full word list", url: "https://github.com/berenslab/llm-excess-vocab/blob/main/results/excess_words.csv" } },
    { id: "plain", label: "Plain language guidelines", title: "Federal Plain Language Guidelines, \"Use simple words and phrases\" (archived copy, December 2024)", url: "https://web.archive.org/web/20241217004940/https://www.plainlanguage.gov/guidelines/words/use-simple-words-phrases/" },
    { id: "claude-prefs", label: "Claude help", title: "Use Claude's personalization features", url: "https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features" },
    { id: "claude-skills", label: "Claude help", title: "Use skills in Claude", url: "https://support.claude.com/en/articles/12512180-use-skills-in-claude" },
    { id: "claude-docs", label: "Claude docs", title: "Create custom skills", url: "https://claude.com/docs/skills/how-to" },
    { id: "chatgpt-ci", label: "OpenAI help", title: "ChatGPT Custom Instructions", url: "https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions" },
    { id: "chatgpt-projects", label: "OpenAI help", title: "Projects in ChatGPT", url: "https://help.openai.com/en/articles/10169521-projects-in-chatgpt" },
    { id: "copilot-ci", label: "Microsoft Support", title: "Customize how Microsoft Copilot responds to you", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you" },
    { id: "copilot-skills", label: "Microsoft Support", title: "Create and edit skills with Copilot", url: "https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot" },
    { id: "copilot-plugins", label: "Microsoft Learn", title: "Understand Agents in Microsoft Copilot", url: "https://learn.microsoft.com/en-us/copilot/manage/copilot-agent-store" }
  ],
  text: {
    intro: "You can tell a band by the way it plays. People should be able to tell you by the way you write. Pick the words you really use in place of the words AI reaches for, and add the habits that are yours. You get a short list to give your AI, so its drafts start out sounding like you.",
    lastReview: "Last reviewed {day}.",
    backupNote: "Your saved words could not be read, so this page started fresh. A copy of the old data is kept in this browser.",
    progress: "Word {n} of {total}",
    legend: "Instead of “{phrase},” I would say:",
    somethingElse: "Something else",
    ownLabel: "The word or phrase I would use",
    keep: "Keep \"{phrase}\"",
    keepNote: "This is one of AI's favorites. Fine if it's yours.",
    changed: "Changed since {day}",
    back: "Back",
    next: "Next",
    skip: "Skip",
    clear: "Clear my pick",
    soundHead: "Your sound",
    soundIntro: "Optional. These are the habits people would know you by. Leave any box empty.",
    seeWords: "See my words",
    resultHead: "My words",
    resultIntro: "Paste this below the voice list you made in lesson 13, or use it on its own.",
    nothingYet: "Pick a few words first.",
    startPicking: "Start picking",
    copy: "Copy",
    copied: "Copied.",
    copyFailed: "Could not copy here. Select the text in the box and copy it.",
    download: "Download as a text file",
    downloadSkill: "Download as a skill file",
    review: "Review my words",
    setupHead: "Put it in your AI",
    setupIntro: "Pick your tool. The quick way is a setting your AI reads in most of your chats. The full way keeps your words in one place you can update.",
    sourcesHead: "Sources",
    checked: "Setup steps checked December 2026. These tools change their menus often, so a name may differ.",
    startOver: "Start over",
    startOverConfirm: "This clears your picks and your sound from this browser. It cannot be undone.",
    startOverYes: "Yes, clear them",
    cancel: "Cancel",
    cleared: "Your picks and your sound are cleared.",
    privacy: "Everything you pick stays in this browser. Nothing is sent anywhere.",
    honesty: "Written with Claude, like lessons 12 and 13."
  }
};
