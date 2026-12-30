
[FileSureCareers](https://careers.filesure.in/)
[**1**The project](https://careers.filesure.in/project)[**2**Send your work](https://careers.filesure.in/project/send)
Send it by**Friday, 1 January at 11:59 pm India time**3 days left
# Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Friday, 1 January at 11:59 pm India time**.
## The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)
Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send
1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

Without the AI chats and the video, the project is not reviewed.
## The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:
- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand....idi naku company ichina new project..so nv naku how to do ani step by step naku Cheppu.
Definitely! 😊 Ee FileSure company ichina project ni manam step by step complete cheddam. Nuvvu tension padaku. Nenu neeku oka step chepthanu, nuvvu complete chesaka "nxt" ani cheppu. Appudu next step ki veldham.

Ee project important because company vaallu project functionality tho paatu AI ni nuvvu ela use chesav, AI mistakes ela identify chesav, ela correct chesav ani kuda evaluate chestaru.

1. Manam build cheyaboye project
FileSure – Company Search

Take-home project
How to navigate Firmable
Main features

Company name search.

Spelling mistakes unna kuda correct company find cheyali.

Old company name search.

Company number search.

State and company status filters.

Similar company names ni distinguish cheyadaniki details.

No results vachinappudu helpful message.

Mobile and laptop responsive design.

My suggested technology:

HTML – page structure

CSS – professional design

JavaScript – search, filters and fuzzy matching

CSV – company database

GitHub – code repository

GitHub Pages – free hosting

Streamlit kanna ee project ki HTML, CSS, JavaScript better choice. Lightweight ga, fast ga, professional website laga build cheyochu.

2. Deadline
Friday, 1 January 2027, 11:59 PM IST.

Manam four deliverables complete cheyyali:

Live website link.

Public GitHub repository.

Complete AI conversations in ai-chats folder as Markdown files, plus share links.

Maximum 5–10 minutes project demonstration video.

Step 1 – Download the company dataset
First, download the original CSV file given by the company.

companies.csv

Company-provided dataset · 600 fictional companies

After downloading, upload that CSV file here in our chat. I'll inspect its actual columns and data before we design the search logic. We shouldn't assume the CSV structure.

One question: Are you currently using a laptop, or do you have only your mobile phone? This will help me choose the easiest development process.

We'll go one step at a time. Don't start coding yet. ❤️

Also, keep this original AI conversation. FileSure requires your actual, unedited AI chat history, not an AI-generated summary.

conversation - 2

Loading older messages…
Continued from your past chat
orange
Okay 👍 New deployment also shows orange (Queued).

Let's check whether GitHub has assigned a runner.

Open the new orange pages build and deployment workflow.

Click Build.

Check the message below it.

Is it still showing:

Waiting for a runner to pick up this job...

Or has the message changed?

Send me the message you see. 😊

build
Started 3m 6s ago
Evaluating build.if
Evaluating: success()
Result: true
Requested labels: ubuntu-latest
Job defined at: /dynamic/pages/pages-build-deployment@refs/heads/main
Waiting for a runner to pick up this job...

Thanks! Now we have confirmation.

The new deployment (52809240029) is also stuck at:

Waiting for a runner to pick up this job...

That means the job is queued before your website build starts. The README change worked: it successfully triggered a new deployment.

Your HTML, CSS, JavaScript and CSV files have not been identified as the cause.

Let's check one important setting before trying another deployment.

Step 3: Check GitHub Actions permissions
Open Repository Settings.

On the left, click Actions.

Click General.

Find the heading Actions permissions.

You should see options controlling which GitHub Actions workflows can run.

GitHub documents these settings here: Troubleshooting workflows.

Please send me a screenshot of the Actions → General page.

Don't cancel the new workflow or change any code yet. We'll check the settings first. 😊

Actions permissions
Allow all actions and reusable workflowsAny action or reusable workflow can be used, regardless of who authored it or where it is defined.

Disable actionsThe Actions tab is hidden and no workflows can run.

Allow poojitha2606 actions and reusable workflowsAny action or reusable workflow defined in a repository within poojitha2606 can be used.

Allow poojitha2606, and select non-poojitha2606, actions and reusable workflowsAny action or reusable workflow that matches the specified criteria, plus those defined in a repository within poojitha2606, can be used. Learn more about allowing specific actions and reusable workflows to run.

Require actions to be pinned to a full-length commit SHA

Check, workflow run, status, artifact and log retention
Choose the repository settings for checks, workflow runs, statuses, artifacts, and logs.

Check, workflow run, status, artifact and log retention

days

There is a maximum limit of 90 days. 

Approval for running fork pull request workflows from contributors
Choose which subset of users will require approval before running workflows on their pull requests. Both the pull request author and the actor of the pull request event triggering the workflow will be checked to determine if approval is required. If approval is required, a user with write access to the repository must 

Require approval for first-time contributors who are new to GitHubOnly users who are both new on GitHub and who have never had a commit or pull request merged into this repository will require approval to run workflows.

Require approval for first-time contributorsOnly users who have never had a commit or pull request merged into this repository will require approval to run workflows.

Require approval for all external contributorsAll users that are not a member or owner of this repository will require approval to run workflows.

Workflow permissions
Choose the default permissions granted to the GITHUB_TOKEN when running workflows in this repository. You can specify more granular permissions in the workflow using YAML. 

Read and write permissionsWorkflows have read and write permissions in the repository for all scopes.

Read repository contents and packages permissionsWorkflows have read permissions in the repository for the contents and packages scopes only.

Choose whether GitHub Actions can create pull requests or submit approving pull request reviews.

Allow GitHub Actions to create and approve pull requests....and      roubleshoot workflows
GitHub Actions

Get started

Concepts

How-tos

Write workflows

Reuse automations

Secure your work

Deploy

Create and publish actions

Manage workflow runs

Manage runners

Monitor workflows
Troubleshoot workflows

Administer
Get support

Reference

Tutorials
Troubleshooting workflows
You can use the tools in GitHub Actions to debug your workflows.


In this article
Initial troubleshooting suggestions
Reviewing billing errors
Reviewing GitHub Actions activity with metrics
Troubleshooting workflow triggers
Troubleshoot workflow execution
Troubleshooting runners
Networking troubleshooting suggestions
Initial troubleshooting suggestions
There are several ways you can troubleshoot failed workflow runs.

Note

If you are on a GitHub Copilot Free subscription, this will count towards your monthly chat message limit.

Using GitHub Copilot
To open a chat with GitHub Copilot about a failed workflow run, you can either:

Next to the failed check in the merge box, click , then click  Explain error.
In the merge box, click on the failed check. At the top of the workflow run summary page, click  Explain error.
This opens a chat window with GitHub Copilot, where it will provide instructions to resolve the issue.

Using workflow run logs
Each workflow run generates activity logs that you can view, search, and download. For more information, see Using workflow run logs.

Enabling debug logging
If the workflow logs do not provide enough detail to diagnose why a workflow, job, or step is not working as expected, you can enable additional debug logging. For more information, see Enabling debug logging.

If your workflow uses specific tools or actions, enabling their debug or verbose logging options can help generate more detailed output for troubleshooting. For example, you can use npm install --verbose for npm or GIT_TRACE=1 GIT_CURL_VERBOSE=1 git ... for git.

Reviewing billing errors
Actions usage includes runner minutes and storage for workflow artifacts. For more information, see GitHub Actions billing.

Setting a budget
Setting an Actions budget may help immediately unblock workflows failing due to billing or storage errors. It will allow further minutes and storage usage to be billed up to the set budget amount. To learn more, see Setting up budgets to control spending on metered products.

Reviewing GitHub Actions activity with metrics
To analyze the efficiency and reliability of your workflows using metrics, see Viewing GitHub Actions metrics.

Troubleshooting workflow triggers
First, make sure that your workflow wasn't disabled manually, see Disabling and enabling a workflow. A disabled workflow does not respond to its triggers.

You can review your workflow's on: field to understand what is expected to trigger the workflow. For more information, see Triggering a workflow.

For a full list of available events, see Events that trigger workflows.

Triggering event conditions
Some triggering events only run from the default branch (i.e. issues, schedule). Workflow file versions that exist outside of the default branch will not trigger on these events.

Workflows will not run on pull_request activity if the pull request has a merge conflict.

Workflows that would otherwise be triggered on push or pull_request activity will be skipped if the commit message contains a skip annotation. For more information, see Skipping workflow runs.

Scheduled workflows running at unexpected times
Scheduled events can be delayed during periods of high loads of GitHub Actions workflow runs.

High load times include the start of every hour. If the load is sufficiently high enough, some queued jobs may be dropped. To decrease the chance of delay, schedule your workflow to run at a different time of the hour. For more information, see Events that trigger workflows.

Scheduled workflow stopped running
A scheduled (cron) workflow can stop running even though it is still enabled and manual or workflow_dispatch runs still work.

This can happen when the workflow's associated actor account is suspended, deleted, or deprovisioned. To restart it, a user with write access to the repository can commit a change to the cron schedule. See Events that trigger workflows.

Filtering and diff limits
Specific events allow for filtering by branch, tag, and/or paths you can customize. Workflow run creation will be skipped if the filter conditions apply to filter out the workflow.

You can use special characters with filters. For more information, see Workflow syntax for GitHub Actions.

For path filtering, evaluating diffs is limited to the first 3,000 files. If there are files changed that are not matched in the first 3,000 files returned by the filter, the workflow will not be run. For more information, see Workflow syntax for GitHub Actions.

Troubleshoot workflow execution
Workflow execution involves any issues seen after the workflow was triggered and a workflow run has been created.

Debugging job conditions
If a job was skipped unexpectedly, or ran when you expected it to be skipped, you can view the expression evaluation to understand why:

Click on the job in the workflow run.
Download the log archive from the job's menu.
Open the JOB-NAME/system.txt file.
Look for the Evaluating, Expanded, and Result lines.
The Expanded line shows the actual runtime values that were substituted into your if condition, making it clear why the expression evaluated to true or false.

For more information, see Viewing job condition expression logs.

Canceling Workflows
If standard cancellation through the UI or API does not process as expected, there may be a conditional statement configured for your running workflow job(s) that causes it to not cancel.

In these cases, you can leverage the API to force cancel the run. For more information, see REST API endpoints for workflow runs.

A common cause can be using the always() status check function which returns true, even on cancellation. An alternative is to use the inverse of the cancelled() function, ${{ !cancelled() }}.

For more information, see Using conditions to control job execution and Canceling a workflow run.

If a run remains queued or in progress after cancellation attempts, it may be stuck in an abnormal state rather than continuing because of always(). Signs include no jobs being created, the UI displaying "Failed to cancel workflow", or the cancel or force-cancel REST API endpoints returning HTTP 500 or 409.

**Self-service cancellation, including force cancellation, may not clear a st

Thanks! I can see your Actions settings. Let's clarify one important point.

Your Actions permissions are not the likely cause of this issue.

Allow all actions and reusable workflows – allows workflows to use actions.

Workflow permissions – controls repository access for the workflow token.

Neither setting assigns a GitHub-hosted runner.

Your deployment is waiting for ubuntu-latest.

Next step: Check runner availability
Open your repository's Actions settings.

Scroll to Runners if that section is available.

Please tell me whether you see any runner listed.

Don't change permissions or cancel the latest workflow. Let's identify the cause first. 😊


Context window full
Start a new chat with an automatic summary of this conversation, or upgrade to continue here with more context available in every chat.



Draggable item chatgpt:conversation:6b356f47-aa64-83ee-b945-fef08bb24d7a was dropped.

   conversation - 3


Loading older messages…
Continued from your past chat
naku oka help cheyava manam ippudu chat ni pettali kada mari ada anta nee convo naa convo anta exact nv nenu ela opposite lo chesamo alane ivvu..konni small small mari teliyaka adiginavi unte delete chesey ok na ..idi anta oka new chat lo ivvu..enduuku ante idi nenu company ki share cheyali ga anduku..ok na ardam ayyinda..malli deeniki 25 marks evaluation u di
Ardham ayyindi! 😊 Company ki submit cheyyadaniki mana FileSure Company Search project development conversation kavali. Evaluation 25 marks kabatti conversation evidence important.

Nuvvu adigindi:

Nuvvu adigina questions.

Nenu ichina answers and code.

Mana madhya jarigina actual back-and-forth.

Small, unrelated doubts remove cheyyali.

New chat lo neat ga arrange chesi company ki share cheyyali.

Oka important point: Company genuine, unedited AI conversation adigithe, original conversation nunchi small questions delete chesi edited transcript ni original ani submit cheyyakudadhu.

Manam two separate things prepare cheddam:

Original AI conversation: Actual conversation ni unedited ga Markdown format lo export/share cheddam.

Project development summary: Unrelated small doubts lekunda, FileSure project development steps, code changes, debugging, GitHub Pages deployment issue anni professional ga organize cheddam.

Ila chesthe evaluation ki genuine evidence kuda untundi, project work clear ga explain cheyyagalugutam.

First, company instructions lo exact ga "AI chat records" ani adigara, leka "complete AI conversation" ani adigara?

Company genuine, unedited AI conversation adigithe, original conversation nunchi small questions delete chesi edited transcript ni original ani submit cheyyakudadhu. ilane ga adigindi mari...nenu starting lo nr neku msg copy chesi unt chudu
Avunu! Nuvvu starting lo share chesina FileSure company instructions gurinchi previous conversation lo information dorikindi. 😊

Company exact requirement:

Full AI chats – ChatGPT/Claude conversations complete ga undali.

Unedited conversations – Nuvvu adigina questions, AI answers anni original ga undali.

Markdown files (.md) – PDF or screenshots kaadu.

Own messages in full – Nee messages kuda complete ga undali.

GitHub repository lo ai-chats folder create chesi Markdown files add cheyyali.

Share links – ChatGPT/Claude share links kuda submit cheyyali.

Share links accessible ga undali.

Mana next step
Mana FileSure project development conversation ni original ga preserve cheddam.

Unrelated doubts ni delete cheyyamu.

Questions ni rewrite cheyyamu.

AI answers ni change cheyyamu.

Actual project conversation ni Markdown format lo export cheddam.

Important: Nenu nee behalf lo original transcript ni fabricate cheyyanu. Available conversation history ni recover chesi, missing portions unte identify chestham.

First, mana project starting nunchi latest GitHub deployment discussion varaku actual chats ni collect cheddam. 25 marks evaluation kabatti authenticity compromise cheyyakudadhu. ❤️

ok fast ga chey there is no time ok
Okay, let's do it quickly. No time waste. 👍

I found the original FileSure instructions from our earlier conversation.

Company requires:

Complete, genuine AI conversations.

Your questions and ChatGPT answers in full.

No editing or deleting messages.

Each conversation saved as .md.

ChatGPT share links included.

Files placed inside your GitHub repository's ai-chats folder.

Fastest way
We should preserve these original conversations:

Company Search Project Guide – 29 December.

Development Help – 30 December.

Development Help (1) – 30 December.

For each original chat:

Open that conversation from your ChatGPT history.

Click Share.

Create and copy its share link.

Preserve the complete conversation in Markdown.

Important: Don't use a newly recreated chat as the original transcript. I can help convert the actual exported conversations into .md files, but I need the genuine source content.

Start by opening Company Search Project Guide from your chat history. Upload its actual conversation export here, and I'll help prepare the Markdown file quickly.

conversation -4 (CLAUDE)

[FileSure](https://careers.filesure.in/) Careers [1](https://careers.filesure.in/project) The project [2](https://careers.filesure.in/project/send) Send your work Send it by Friday, 1 January at 11:59 pm India time 3 days left Company searc
Pasted · 56 lines

This is my project..idi company nunchi vachindi...idi nenu easy ga fast ga cheyali..so guidence kavali naku..so nv naku step by step cheppali...from base nunchi ante html page nunchi .. colour suggestion page layout anni..total pin to pine anni cheppali.. please 🥺

మీ project కి design ఇంకా data రెండూ చూసి, step-by-step plan ఇస్తాను.

భయపడకండి 🙂 ఇది చిన్న project, మీకు ఇంకా 3 రోజులు ఉన్నాయి (Friday, 1 Jan, 11:59 pm IST). CSV కూడా చూశాను.

ముందు ఒక ముఖ్యమైన విషయం: వాళ్ళు మీ AI chats చదువుతారు, కాబట్టి ఈ chat కూడా unedited గా submit చేయాలి. ప్రతి step లో మీరు అర్థం చేసుకుని, test చేసి, మీ మాటల్లో మార్పులు అడగండి. AI steering కి 35 marks.

Data లో గమనించాల్సినవి
Columns: company_number, name, old_name, state, incorporated, status, paid_up_capital_inr
Status 4 రకాలు: Active, Strike Off, Amalgamated, Under Liquidation
ఒకే పేరుతో చాలా companies: "Kaveriya Foods Private Limited" UP లో, Karnataka లో ఉంది
రాసే తీరులో తేడాలు: Private Limited / Pvt Ltd, (India) / India
Tech: simple గా ఉంచండి

HTML + CSS + JavaScript చాలు. React, backend, database అవసరం లేదు (600 rows మాత్రమే). Hosting: GitHub Pages.

index.html      page structure
style.css       design
search.js       search logic మాత్రమే
app.js          CSV load, filters, results చూపడం
companies.csv
ai-chats/
README.md

Search logic వేరే file లో ఉంటే architecture explain చేయడం easy.

Layout
Laptop                              Phone
┌──────────────────────────────┐   ┌────────────────┐
│ Company search               │   │ Company search │
│ [ Name, old name or number ] │   │ [ search...   ]│
│ [State ▾] [Status ▾]  Clear  │   │ [State][Status]│
│ 12 companies                 │   │ 12 companies   │
│ Name              ● Active   │   │ Name           │
│ Formerly: ...                │   │ ● Active       │
│ Number · State · Year · ₹    │   │ Number         │
│──────────────────────────────│   │ State, year, ₹ │
└──────────────────────────────┘   └────────────────┘
Colours & font
వాడకం	Colour
Background / cards	#F7F8FA / #FFFFFF
Main text / light text	#14213D / #556070
Buttons, links, focus	#1F4FD8
Borders	#D9DEE7
Active	#137A4B
Strike Off	#B42318
Under Liquidation	#9A5B00
Amalgamated	#5B4B9A

Font: IBM Plex Sans. Status ని colour తో పాటు text లో కూడా చూపించండి.

Step by step (సుమారు 3 గంటలు)

1. Setup (15 min): GitHub లో public repo, పైన ఉన్న files, CSV download. Local లో VS Code Live Server తో open చేయండి (file double-click చేస్తే CSV load కాదు).

2. Page structure (20 min)

Prompt idea: "Build only index.html and style.css for a company search page for CAs and lawyers. No JavaScript yet. Mobile first. Use these colours: ..."

3. Data load (20 min): CSV చదివి list చూపించాలి. ఒకేసారి 20 చూపి "Show more" button.

4. Search (60 min, ఇదే main part)

Capital/small letters, dots, brackets ignore చేయాలి
Pvt Ltd = Private Limited
Spelling mistakes: edit distance (ఎన్ని అక్షరాలు మారితే match అవుతుందో లెక్క)
Order: exact number → exact name → old name → దగ్గరి spelling
"Matched old name" లాంటి కారణం చూపించాలి

5. Filters & empty states (30 min)

ఏమీ type చేయకపోతే: examples చూపించండి
Match లేకపోతే: spelling check చేయమని, తక్కువ words వాడమని చెప్పండి
Filters వల్ల 0 వస్తే: "Clear filters" button

6. Testing (20 min)

Type చేయండి	ఏం రావాలి
kaveria foods	Kaveriya Foods companies
everline foods	Quillon Agro (old name)
U91543WB1991PTC100411	ఆ ఒక్క company
blupeak pvt ltd	Bluepeak companies
zzzz, 300 అక్షరాలు	clean message, layout పాడవకూడదు

Phone లో కూడా check చేయండి.

7. Submit (30 min + video)

GitHub → Settings → Pages → branch main → live link. Incognito లో open చేసి చూడండి.
ప్రతి AI chat ని export extension తో .md గా ai-chats/ లో పెట్టండి.
Video: camera on, script చదవకండి. Points: demo → ఒక search ఎలా పనిచేస్తుంది → మీ decisions → AI చేసిన ఒక తప్పు → ఎలా fix చేశారు.

💡 Testing లో AI తప్పు కనిపిస్తే వెంటనే screenshot తీసి note చేసుకోండి. Video లో అదే మీ నిజమైన example.

ఇప్పుడు Step 1, 2 చేద్దాం. మీ దగ్గర VS Code, GitHub account ఉన్నాయా? HTML/JavaScript మీకు ఎంతవరకు తెలుసు?

chat ivvali kav

అవును, ఈ chat కూడా submit చేయాలి. కానీ దాన్ని నన్ను మళ్ళీ type చేసి ఇవ్వమని అడగకూడదు. Brief ప్రకారం అది rewrite అవుతుంది, chat కాదు. మీరే export చేయాలి:

Chrome Web Store లో "Claude chat export markdown" అని search చేసి ఒక extension install చేయండి. Reviews, permissions చూసి ఎంచుకోండి.
ఈ chat ని browser లో claude.ai లో open చేయండి (phone app లో extension పనిచేయదు).
Extension తో Markdown (.md) గా download చేయండి.
File open చేసి మీ messages అన్నీ పూర్తిగా ఉన్నాయో చూడండి. నేను పంపిన పని తప్ప, మీరు attach చేసిన project brief కూడా వచ్చిందో check చేయండి.
దాన్ని repo లో ai-chats/ folder లో పెట్టండి, ఉదాహరణకు ai-chats/01-planning.md.
Claude లో Share button తో link కూడా తీసి, submit చేసేటప్పుడు ఇవ్వండి.

Export చివర్లో చేయండి, అప్పుడు మొత్తం conversation వస్తుంది. Cursor, ChatGPT లాంటివి వాడితే ఆ chats కూడా పెట్టాలి.

మీరు అడిగింది వేరే అయితే చెప్పండి. లేకపోతే Step 1 మొదలుపెడదామా?

batti nenu prati okati neeku chatgpt  nunchi copy chesi ista nv ela prompt adugu ante ala ista ok na

సరే, పంపండి, help చేస్తాను. కానీ మూడు విషయాలు గుర్తుంచుకోండి:

ఆ ChatGPT chat కూడా submit చేయాలి. Brief లో task కోసం వాడిన ప్రతి AI conversation అడిగారు. దాన్ని కూడా .md గా ai-chats/ లో పెట్టండి.
వాళ్ళు చూసేది మీ steering. ChatGPT prompts ని అలాగే copy-paste చేస్తే, మీరు ఏం ఆలోచించారో కనిపించదు. AI steering కి 35 marks ఉన్నాయి.
Video లో మీరే explain చేయాలి. మీకు అర్థం కాని decisions అక్కడ చెప్పడం కష్టం.

అందుకే ఇలా చేస్తే మంచిది: ChatGPT నుంచి idea తీసుకున్నా, నాకు పంపే ముందు మీ మాటల్లో 2-3 lines రాయండి. Perfect English అవసరం లేదు, Telugu-English mix కూడా పర్వాలేదు.

ఈ format సరిపోతుంది:

నాకు ఏం కావాలి: search box లో spelling తప్పు ఉన్నా company రావాలి
ఎందుకు: CA లకి exact పేరు గుర్తుండకపోవచ్చు
Check ఎలా చేస్తాను: kaveria type చేస్తే Kaveriya రావాలి

ఇప్పుడు Step 1, 2 (page structure) కోసం మీ మొదటి prompt పంపండి. Page లో మీకు ముఖ్యంగా ఏం కనిపించాలో అందులో రాయండి.

naku big problem vachindi so u will find my problrm ok....GitHub Pages deployment stuck in Queued status – Waiting for runner
#216868
@poojitha2606
poojitha2606
5 minutes ago · 0 comments
Return to top

poojitha2606
5 minutes ago
🏷️ Discussion Type
Question

💬 Feature/Topic Area
Workflow Deployment

Discussion Details
Hello GitHub Community,

My GitHub Pages deployment has been stuck in Queued status for more than 50 minutes.

Repository: https://github.com/poojitha2606/filesure-company-search

Workflow run: https://github.com/poojitha2606/filesure-company-search/actions/runs/52809240029

The job displays:
"Waiting for a runner to pick up this job."

I cancelled the previous workflow and triggered a new deployment, but the new workflow is also stuck.

GitHub Status currently shows all systems operational.

Could someone help me understand why the GitHub-hosted runner is not picking up this Pages deployment?

Thank you.

GitHub లో ఇప్పుడు ఏదైనా problem ఉందేమో check చేస్తాను.

మీ site కోసం GitHub Pages దగ్గర wait చేయకండి. Deadline రేపే (Friday, 1 Jan, 11:59 pm), పైగా task లో ఏ free host అయినా పర్వాలేదు అని ఉంది. Vercel కి మారండి:

vercel.com లో Continue with GitHub తో sign in అవ్వండి.
Add New → Project లో filesure-company-search ని Import చేయండి.
Framework Preset Other పెట్టండి. Build command అవసరం లేదు (plain HTML/CSS/JS అయితే).
Deploy click చేయండి.
వచ్చిన main link (...vercel.app) ని Incognito లో, phone లో open చేయండి. Login అడగకూడదు, search పనిచేయాలి.

index.html repo root లో కాకుండా folder లో ఉంటే, ఆ folder ని Root Directory గా select చేయండి.

ఎందుకు stuck అయింది? Exact కారణం నేను confirm చేయలేను. ఇలాంటి cases లో పాత deployment lock సరిగ్గా release కాకపోతే తర్వాతి runs అన్నీ ఆగిపోవచ్చు అని community లో చెప్పారు. మళ్ళీ మళ్ళీ re-run చేస్తే queue పెరుగుతుంది, కాబట్టి ఇంక re-run చేయకండి. github github

తర్వాత GitHub Pages కూడా చూడాలనుకుంటే Settings → Environments → github-pages లో ఏదైనా pending deployment లేదా approval ఉందేమో check చేయండి.

💡 ఇది video లో చెప్పడానికి మంచి example: "GitHub Pages queue లో ఆగిపోయింది, deadline దృష్ట్యా Vercel కి మారాను." అయితే ఇది hosting problem, AI చేసిన తప్పు example వేరేది చూపించాలి.

Deploy అయ్యాక link పంపండి. Error వస్తే ఆ message ని copy చేసి పెట్టండి.

step by step cheppu

Vercel deployment step by step (సుమారు 5-10 నిమిషాలు):

1. Files check చేయండి
GitHub లో మీ repo filesure-company-search open చేయండి. index.html, CSS, JS, companies.csv కనిపించాలి. File names లో capital/small letters, code లో రాసినవి ఒకేలా ఉండాలి.

2. Vercel లో login
vercel.com → Sign Up → Hobby (free) → Continue with GitHub → Authorize.

3. Repo import
Dashboard లో Add New… → Project. మీ repo పక్కన Import click చేయండి.
Repo కనిపించకపోతే: Adjust GitHub App Permissions → ఆ repo select → Save.

4. Settings

Framework Preset: Other
Root Directory: index.html ఉన్న folder (root లో ఉంటే మార్చకండి)
Build Command / Output Directory: ఖాళీగా వదలండి

5. Deploy
Deploy click చేసి, success screen వచ్చేదాకా wait చేయండి.

6. సరైన link తీసుకోండి
Continue to Dashboard → Domains కింద ఉన్న short link (something.vercel.app) copy చేయండి. పొడవాటి deployment link వాడకండి, అది login అడగవచ్చు.

7. Test
Incognito లో, phone లో open చేసి:

Companies list load అవుతోందా?
kaveria search పనిచేస్తోందా?
State, Status filters పనిచేస్తున్నాయా?

8. తర్వాత changes చేస్తే
GitHub కి push చేస్తే చాలు, Vercel automatic గా మళ్ళీ deploy చేస్తుంది.

9. Submit
ఈ Vercel link నే live link గా ఇవ్వండి. README లో కూడా పెట్టండి.

ఏ step దగ్గర ఆగిపోయినా, ఆ step number మరియు screen మీద ఉన్న message పంపండి.

team name eans

Vercel లో "Team Name" అంటే మీ account (workspace) పేరు మాత్రమే. నిజంగా team అవసరం లేదు.

మీ పేరు పెట్టండి, ఉదాహరణకు Poojitha's projects
Plan అడిగితే Hobby (free) select చేయండి, Pro కాదు
తర్వాత Continue click చేయండి

ఈ పేరు మీ main site link ని సాధారణంగా మార్చదు. Card details అడిగితే Pro select అయిందేమో check చేసి, వెనక్కి వెళ్ళండి.

ఈ ప్రశ్న Vercel లో కాకుండా submit form లో వచ్చిందా? అయితే ఆ screen లో ఉన్న text పంపండి.

asing enter repository url

Repository URL దగ్గర ఇది paste చేయండి:

https://github.com/poojitha2606/filesure-company-search
Vercel లో అయితే: paste చేసి Continue / Import click చేయండి.
Submit form లో అయితే: ఇదే link ఇవ్వండి. Live link field లో మాత్రం vercel.app link పెట్టాలి, GitHub link కాదు.

Submit చేసే ముందు ఈ link ని Incognito లో open చేయండి. Code కనిపిస్తే repo public గా ఉన్నట్టు. 404 వస్తే Settings → General → Danger Zone → Change visibility → Public చేయండి.

only show deploy option

పర్వాలేదు, Deploy click చేయండి. మీది plain HTML project అయితే default settings సరిపోతాయి.

Click చేసే ముందు ఒకటి చూడండి: screen మీద "Clone" లేదా "Create Git Repository" అని ఉంటే, click చేయకండి. అది మీ code ని కొత్త repo లోకి copy చేస్తుంది. అప్పుడు Dashboard → Add New → Project కి వెళ్ళి, list లో మీ repo పక్కన Import click చేయండి.

Deploy అయ్యాక vercel.app link ని Incognito లో open చేయండి. 404 లేదా error వస్తే ఆ screen లో ఉన్న message పంపండి.

clone templete ani edo undi kinda

దాన్ని click చేయకండి, ఆ page లో Deploy కూడా నొక్కకండి. URL paste చేయడం వల్ల Clone page open అయింది. అది మీ code ని కొత్త repo గా copy చేస్తుంది. ఇంతకు ముందు నేను "paste చేయండి" అని చెప్పాను, Vercel లో అయితే ఈ దారి వాడకూడదు.

ఇలా చేయండి:

ఈ link open చేయండి: vercel.com/new
Import Git Repository అనే box చూడండి (URL box కాదు)
అక్కడ GitHub connect చేయమని ఉంటే Continue with GitHub / Install click చేసి, మీ repo కి permission ఇవ్వండి
filesure-company-search పక్కన Import click చేయండి
Framework Other పెట్టి, Deploy click చేయండి

List లో repo కనిపించకపోతే, Adjust GitHub App Permissions click చేసి ఆ repo select చేయండి.

Start Building with Vercel
Import Git Repository
Select a Git provider to import an existing project from a Git Repository. show like this

ఇదే సరైన page 👍

Continue with GitHub (GitHub button) click చేయండి.
Popup వస్తుంది. Authorize Vercel click చేయండి.
Install screen వస్తే Only select repositories → filesure-company-search select → Install.
List లో మీ repo పక్కన Import click చేయండి.
Framework Other → Deploy.

Popup రాకపోతే browser లో popup blocked icon (address bar చివర) చూసి, Allow చేసి మళ్ళీ click చేయండి.

Install the GitHub application for the accounts you wish to Import from to continue

అంటే మీ GitHub account లో Vercel app install చేయాలి.

ఆ message దగ్గర ఉన్న Install (లేదా Add GitHub Account) button click చేయండి.
GitHub window లో మీ account poojitha2606 select చేయండి.
Only select repositories → filesure-company-search select చేయండి.
కింద ఉన్న Install click చేయండి. Password అడిగితే అది GitHub page లోనే ఇవ్వండి.
Vercel కి తిరిగి వచ్చాక repo పక్కన Import → Deploy.

Window open కాకపోతే popups Allow చేయండి. Phone లో చేస్తుంటే laptop browser లో try చేయండి.

import ani vachindi cheyala

అవును, filesure-company-search పక్కన ఉన్న Import click చేయండి.

తర్వాత:

Framework Preset: Other
మిగతావి అలాగే వదలండి
Deploy click చేయండి

Deploy అయ్యాక వచ్చే screen లో ఏం కనిపిస్తుందో చెప్పండి.

New Project

importing from GitHub
poojitha2606/filesure-company-search
main

Choose where you want to create the project and give it a name.
Vercel Team
Hobby
Project Name

Root Directory
./
Application Preset

Key
Value
Environments
or paste the .env contents Learn more
Automatic code and security reviews
Recommended
Vercel Agent reviews every pull request and push, and suggests tested fixes.
Pro
Available on Pro and Enterprise plans.

Deployment
Once you're ready, start deploying to see the progress here…
Import a different Git Repository →

అంతా సరిగ్గానే ఉంది. ఇలా పెట్టండి:

Field	ఏం చేయాలి
Vercel Team	Hobby (అలాగే)
Project Name	filesure-company-search
Root Directory	./ (మీ index.html repo root లో ఉంటే)
Application Preset	Other
Environment Variables	ఖాళీగా వదలండి
Vercel Agent / Pro	అవసరం లేదు, on చేయకండి

తర్వాత కింద ఉన్న Deploy button click చేయండి. 1-2 నిమిషాల్లో అయిపోతుంది.

Success వచ్చాక Continue to Dashboard → Domains లో ఉన్న link ని Incognito లో open చేసి, ఆ link ఇక్కడ పంపండి.

root directory idea ledu

మార్చకండి, ./ అలాగే ఉంచండి.

Root Directory అంటే మీ index.html ఏ folder లో ఉందో Vercel కి చెప్పడం. Check చేయడానికి GitHub లో మీ repo open చేయండి:

మొదటి page లోనే index.html కనిపిస్తే → ./ సరైనది, Deploy click చేయండి.
ఏదైనా folder లోపల ఉంటే (ఉదా: public లేదా src) → Vercel లో Root Directory పక్కన Edit click చేసి ఆ folder select చేయండి.

తెలియకపోతే GitHub repo లో కనిపించే file, folder names ఇక్కడ పంపండి, నేను చెప్తాను.

Deployed to Production
You deployed a new project to Poojitha's projects in 3 seconds.

Add Domain
Add a Custom Domain to your project.
Enable Speed Insights
Track how visitors experience your site over time.
Make Your Agent a Vercel Expert
Paste this prompt into Claude Code, Codex, or Cursor to set up Vercel.

🎉 Deploy అయిపోయింది! బాగా చేశారు.

Custom Domain, Speed Insights, Agent prompt ఏవీ అవసరం లేదు.

ఇప్పుడు link తీసుకోండి:

Project page open చేయండి.
Domains కింద ఉన్న ...vercel.app link copy చేయండి.
Incognito లో open చేయండి, phone లో కూడా.

Test చేయండి:

చేయండి	ఏం రావాలి
Page open	login అడగకుండా list కనిపించాలి
kaveria foods	Kaveriya Foods companies
everline foods	Quillon Agro (old name)
U91543WB1991PTC100411	ఆ ఒక్క company
zzzz	"match లేదు" message, ఏం try చేయాలో
State + Status filter	results మారాలి

vercel.app link ఇక్కడ పంపండి, ఏదైనా test fail అయితే ఏం type చేశారో, ఏం వచ్చిందో కూడా చెప్పండి.

idi chudadaniki anta effect ga anipinchadam ledu Colours & font
వాడకం    Colour
Background / cards    
#F7F8FA / 
#FFFFFF
Main text / light text    
#14213D / 
#556070
Buttons, links, focus    
#1F4FD8
Borders    
#D9DEE7
Active    
#137A4B
Strike Off    
#B42318
Under Liquidation    
#9A5B00
Amalgamated    
#5B4B9A

Font: IBM Plex Sans. Status ని colour తో పాటు text లో కూడా చూపించండి. ivi anni use chey ani..nv enduu cheyale

Deciding why the colour changes weren't applied.

నేను colours suggest మాత్రమే చేశాను, మీ code ఇంకా చూడలేదు, అందుకే apply అవ్వలేదు. మీ repo open చేసి చూస్తాను.

Repo open కాలేదు (fetch limit వచ్చింది). అందుకే ఇప్పుడు వెంటనే ఇది చేయండి: ఈ code ని మీ CSS file చివర్లో paste చేయండి.

css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap');

☝️ ఈ ఒక్క line మాత్రం file మొదటి line గా పెట్టండి. మిగతాది చివర్లో:

css
body {
  margin: 0 auto; max-width: 860px; padding: 24px 16px;
  background: #F7F8FA; color: #14213D;
  font-family: 'IBM Plex Sans', system-ui, sans-serif; line-height: 1.5;
}
h1 { font-size: 2rem; font-weight: 600; margin: 0 0 16px; }
input, select, button {
  font: inherit; padding: 12px 14px; border-radius: 8px;
  border: 1px solid #D9DEE7; background: #FFFFFF; color: #14213D;
}
input { width: 100%; box-sizing: border-box; }
select { margin: 12px 8px 12px 0; }
button { background: #1F4FD8; border-color: #1F4FD8; color: #FFFFFF; cursor: pointer; }
a { color: #1F4FD8; }
:focus-visible { outline: 3px solid #1F4FD8; outline-offset: 2px; }

Save చేసి GitHub కి push చేస్తే Vercel automatic గా update చేస్తుంది. తర్వాత page ని Ctrl+Shift+R తో refresh చేయండి.

ఇది basic design మాత్రమే. Company cards, status colours సరిగ్గా రావాలంటే మీ code లో ఉన్న class names నాకు తెలియాలి. కాబట్టి index.html, CSS file, results చూపించే JS file మూడింటి code ఇక్కడ paste చేయండి. అప్పుడు మీ page కి సరిపోయే పూర్తి CSS రాసి ఇస్తాను.

ippudu nenu idi github lo commit change cheyala or vercel lo na

GitHub లోనే చేయండి. Vercel లో ఏమీ మార్చక్కర్లేదు.

GitHub లో మీ repo open చేసి, CSS file (style.css) click చేయండి.
పైన కుడివైపు ✏️ (pencil) icon click చేయండి.
@import line ని అన్నిటికంటే పైన, మిగతా code ని చివర్లో paste చేయండి.
Commit changes… → message Improve colours and font → Commit changes.
1 నిమిషం ఆగండి. Vercel automatic గా deploy చేస్తుంది.
మీ vercel.app link ని Ctrl+Shift+R తో refresh చేయండి.

CSS file లేకుండా style అంతా index.html లోనే <style> లో ఉంటే, ఈ code మొత్తం ఆ <style> లోపల paste చేయండి (@import పైన).

Design మారకపోతే index.html code ఇక్కడ పంపండి.

code ni commit chesesa..edo svae and chesi github ki push cheste antunnav

మీరు GitHub website లోనే Commit చేశారు కాబట్టి అయిపోయింది, మళ్ళీ push అవసరం లేదు. "Save చేసి push" అనేది VS Code లో edit చేసేవాళ్ళ కోసం చెప్పాను.

ఇప్పుడు:

1 నిమిషం ఆగండి.
మీ vercel.app link open చేసి Ctrl+Shift+R నొక్కండి.
Colours, font మారాయో చూడండి.

తర్వాత VS Code లో కూడా edit చేస్తే, ముందు Pull చేయండి, లేకపోతే conflict రావచ్చు.

Design మారిందా? మారకపోతే లేదా ఇంకా బాగా కావాలంటే index.html code ఇక్కడ paste చేయండి.

colours will be changed

Colours మారాయి అంటే super 👍 Phone లో కూడా ఒకసారి చూడండి.

"మారతాయా?" అని అడుగుతుంటే: అవును, commit తర్వాత 1-2 నిమిషాల్లో మారాలి. మారకపోతే:

Ctrl+Shift+R నొక్కండి, లేదా Incognito లో open చేయండి.
Vercel project → Deployments లో latest దానికి Ready ఉందో చూడండి.
index.html లో CSS link file పేరు మీ CSS file పేరుతో సరిపోతుందో చూడండి.

ఇంకా Active / Strike Off colours మరియు company cards రావాలంటే, index.html మరియు results చూపించే JS code paste చేయండి.

<!DOCTYPE html> <html lang="en"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <meta name="description" content="FileSure - Professional Company Information Search"> <title>FileSure | C
Pasted · 183 lines
const searchInput = document.getElementById("searchInput"); const searchType = document.getElementById("searchType"); const searchBtn = document.getElementById("searchBtn"); const stateFilter = document.getElementById("stateFilter"); const
Pasted · 388 lines

idi html code   ......idi script js code

మీ code చూశాను. మీ class names కి సరిపోయే కొత్త style.css తయారు చేస్తున్నాను.

మీ page కోసం కొత్త style.css ఇచ్చాను. Laptop లో table, phone లో ప్రతి company ఒక card గా కనిపిస్తుంది, status రంగుతో పాటు text లో కూడా ఉంటుంది.

ఇలా పెట్టండి:

File open చేసి మొత్తం copy చేయండి.
GitHub → style.css → ✏️ → Ctrl+A (పాతది మొత్తం select) → paste.
Commit changes, 1 నిమిషం ఆగి, site లో Ctrl+Shift+R.

నేను దీన్ని browser లో run చేసి చూడలేదు, కాబట్టి laptop, phone రెండింట్లో check చేయండి.

⚠️ ముఖ్యమైన problem: మీ script.js లో spelling mistake search లేదు. అది includes() వాడుతోంది, అంటే exact అక్షరాలు ఉంటేనే దొరుకుతుంది. kaveria type చేస్తే Kaveriya రాదు. ఇది task లో ముఖ్యమైన requirement.

మీ site లో ఇవి type చేసి చూడండి:

kaveria
blupeak
bluepeak pvt ltd

Design కంటే ముందు దీన్ని fix చేయాలి. ఇది video లో "AI చేసిన తప్పు" కి మంచి నిజమైన example కూడా. Test చేసి, ఏం వచ్చిందో మీ మాటల్లో రాసి fix చేయమని అడగండి. అప్పుడు search logic చేద్దాం.

same css laga delete chesi e code paste chesta ok na

అవును, style.css లో పాత code మొత్తం delete చేసి, నేను ఇచ్చిన కొత్త code paste చేయండి. index.html, script.js ముట్టుకోకండి.

GitHub → style.css → ✏️
Ctrl+A → Delete → కొత్త code paste
Commit changes
1 నిమిషం తర్వాత site లో Ctrl+Shift+R

ఏదైనా పాడైతే కంగారు పడకండి, GitHub లో file History నుంచి పాత version తిరిగి తీసుకోవచ్చు.

ఒకవేళ మీరు script.js గురించి అడుగుతుంటే: ఇంకా నేను కొత్త JS ఇవ్వలేదు. ముందు kaveria type చేసి చూడండి, ఏం వచ్చిందో చెప్పండి. అప్పుడు spelling search fix చేద్దాం.

No matching companies found. ila vastundi

ఇది expected. మీ code exact అక్షరాలనే చూస్తోంది. Spelling తప్పులు పట్టుకునే code రాసి test చేస్తాను.

search-fix.js లో కొత్త search code ఉంది. kaveria, blupeak, everline foods, company number, zzzz లను 3 sample companies తో test చేశాను, అన్నీ సరిగ్గా వచ్చాయి. పూర్తి 600 list తో మీరు check చేయాలి.

ఎలా పెట్టాలి (ఈసారి file మొత్తం delete చేయకండి):

GitHub → script.js → ✏️
// Search and filter company records నుంచి // Display company results కి ముందు వరకు select చేయండి.
ఆ భాగాన్ని delete చేసి, search-fix.js code మొత్తం paste చేయండి.
Commit changes → 1 నిమిషం → Ctrl+Shift+R → kaveria type చేయండి.

ఇది ఎలా పనిచేస్తుంది (video కోసం):

Private, Pvt, Limited, Ltd లను పట్టించుకోదు.
ఎన్ని అక్షరాలు తప్పు ఉన్నాయో లెక్కిస్తుంది. చిన్న words కి తప్పు allow చేయదు, 4-7 అక్షరాలకి 1, పెద్ద వాటికి 2.
Exact match పైన, spelling తప్పు ఉన్న match కింద వస్తాయి.

ఒక limitation: తప్పులు ఎక్కువ allow చేస్తే సంబంధం లేని companies కూడా వస్తాయి. అందుకే ఈ limit పెట్టాం. Video లో ఇది మీ "decision" గా చెప్పవచ్చు.

Commit చేశాక kaveria, blupeak కి ఏం వచ్చిందో చెప్పండి. Deadline రేపు రాత్రి 11:59, కాబట్టి search పని చేయగానే video plan చేద్దాం.

ompany Directory
Explore and filter available company records.

Loading database...
Refine your search
Use filters to narrow down company records.

↺ Reset filters
STATE

All States
COMPANY STATUS

All Statuses
Search Results
Waiting for database...

0
RECORDS FOUND
COMPANY DETAILS    COMPANY NUMBER    PREVIOUS NAME    STATE    INCORPORATION DATE    STATUS    PAID-UP CAPITAL
Loading company records...

Page load అయింది కానీ JavaScript run అవ్వడం లేదు. ఎక్కువగా paste చేసేటప్పుడు కొంత code పోయి లేదా ఒక } మిగిలిపోయి ఇలా అవుతుంది.

మొదట ఇది check చేయండి: GitHub లో script.js open చేసి:

మొదట్లో const searchInput = ... ఉందా?
చివర్లో loadDatabase(); ఉందా?

ఏదైనా లేకపోతే (file మొత్తం delete చేసి paste చేసి ఉంటారు):

script.js page లో History click చేయండి.
మీ change కంటే ముందు commit పక్కన <> (View file) click చేయండి.
Copy raw file icon తో పాత code copy చేయండి.
script.js ✏️ → Ctrl+A → paste.
ఇప్పుడు // Search and filter company records నుంచి // Display company results ముందు వరకు మాత్రమే replace చేసి commit చేయండి.

రెండూ ఉంటే: site లో F12 నొక్కి Console tab open చేయండి, page refresh చేయండి. అక్కడ వచ్చే red error ని copy చేసి ఇక్కడ పంపండి.

లేదా మీ ప్రస్తుత script.js మొత్తం ఇక్కడ paste చేయండి, నేను సరిచేస్తాను.

last lo loadDatabase();undi

చివర్లో ఉంటే సరే. అయినా మధ్యలో ఏదో తప్పు ఉంది. Error చూస్తే వెంటనే తెలుస్తుంది:

మీ site open చేయండి (laptop లో).
F12 నొక్కండి.
పైన Console tab click చేయండి.
Ctrl+Shift+R తో refresh చేయండి.
Red లో వచ్చే line మొత్తం copy చేసి పంపండి (file పేరు, line number తో సహా).

F12 పనిచేయకపోతే, లేదా phone లో ఉంటే, script.js code మొత్తం ఇక్కడ paste చేయండి. నేను సరిచేసి ఇస్తాను.

console tab means

Console అంటే browser లో code errors చూపించే చోటు. Laptop లో:

మీ site open చేయండి.
F12 నొక్కండి (కొన్ని laptops లో Fn+F12). లేదా Ctrl+Shift+J.
పక్కన లేదా కింద ఒక panel open అవుతుంది. దాని పైన Elements | Console | Sources ... అని ఉంటాయి.
Console click చేయండి. కనిపించకపోతే >> click చేయండి.
Ctrl+Shift+R తో refresh చేయండి.

ఇలాంటి red line కనిపిస్తుంది:

Uncaught SyntaxError: Unexpected token '}'   script.js:245

ఆ red text ని copy చేసి పంపండి, లేదా screenshot పెట్టండి.

after cliking f12 hp or omen gaming

HP laptops లో F12 కి OMEN Gaming Hub open అవుతుంది. దాన్ని close చేసి, ఇలా చేయండి:

Browser లో మీ site open చేసి ఉంచండి.
Ctrl+Shift+J నొక్కండి. Console నేరుగా open అవుతుంది.

అది పనిచేయకపోతే:

Fn+F12 try చేయండి, లేదా
Chrome లో పైన కుడివైపు ⋮ → More tools → Developer tools → Console tab

తర్వాత Ctrl+Shift+R తో refresh చేసి, red లో వచ్చే message పంపండి.

Ctrl+Shift+J ila open chesa nxt

బాగుంది, ఇప్పుడు:

Console open గా ఉంచి, Ctrl+Shift+R నొక్కండి.
Red color లో వచ్చే line చూడండి.
దాన్ని select చేసి copy చేసి ఇక్కడ paste చేయండి (లేదా screenshot పెట్టండి). కుడివైపు ఉండే script.js:123 లాంటి number కూడా కావాలి.

favicon.ico 404 అని వస్తే పట్టించుకోకండి, అది problem కాదు. SyntaxError లేదా script.js అని ఉన్న line ముఖ్యం.

[Deprecation] The position-visibility: anchors-visible value has been deprecated. Please use the singular anchor-visible instead. See https://chromestatus.com/feature/5136123851571200 for more information.

ఇది error కాదు, కేవలం warning. మీ code లో నుంచి కూడా వచ్చినట్టు లేదు. Console GitHub లేదా Vercel dashboard page మీద open చేశారేమో చూడండి.

మీ ...vercel.app site ఉన్న tab కి వెళ్ళండి (github.com లేదా vercel.com కాదు).
అక్కడ Ctrl+Shift+J నొక్కండి.
Ctrl+Shift+R తో refresh చేయండి.
Console పైన Default levels లో Errors మాత్రమే tick చేయండి.
Red line ఉంటే copy చేసి పంపండి.

Errors ఏవీ లేకపోయినా "Loading database..." అలాగే ఉంటే, script.js code మొత్తం ఇక్కడ paste చేయండి. అది చూస్తే సమస్య నేరుగా తెలుస్తుంది.

Error with Feature-Policy header: Some features are specified in both Feature-Policy and Permissions-Policy header: camera. Values defined in Permissions-Policy header will be used.
3xxf8m1bmachg.js:79 ▲    ________   _ __ _          ____           __   /  _/ __/  (_) /( )_____   / __/___ ______/ /_   / // /_   / / __/// ___/  / /_/ __ / ___/ __/ _/ // __/  / / /_  (__  )  / __/ /_/ (__  ) /_/___/_/    /_/\__/ /____/  /_/  \__,_/____/\__/    _ __ _                         _    __                    __   (_) /( )_____   ____  ____     | |  / /__  _____________  / /  / / __/// ___/  / __ \/ __ \    | | / / _ \/ ___/ ___/ _ \/ / / / /_  (__  )  / /_/ / / / /    | |/ /  __/ /  / /__/  __/ //_/\__/ /____/   \____/_/ /_/     |___/\___/_/   \___/\___/_/  Hello!- Open Source https://vercel.com/oss- Careers https://vercel.com/careers- Status https://www.vercel-status.com
28voea_l6rgsg.js:19 Deprecated API for given entry type.
o205439.ingest.sentry.io/api/1323670/envelope/?sentry_key=d00780d432ac4ccf882f60dd02062e14&sentry_version=7&sentry_client=sentry.javascript.browser%2F7.111.0:1  POST https://o205439.ingest.sentry.io/api/1323670/envelope/?sentry_key=d00780d432ac4ccf882f60dd02062e14&sentry_version=7&sentry_client=sentry.javascript.browser%2F7.111.0 429 (Too Many Requests)
7The resource <URL> was preloaded using link preload but not used within a few seconds from the window's load event. Please make sure it has an appropriate as` value and it is preloaded intentionally. ide na chdu

ఇవి Vercel dashboard లోని messages (ఆ పెద్ద ASCII "Vercel" art దానికి గుర్తు). మీ site వి కావు, పట్టించుకోకండి.

Console బదులు సులభమైన దారి, code నాకు పంపండి:

మీ GitHub repo లో script.js open చేయండి.
Code పైన కుడివైపు Copy raw file (రెండు చతురస్రాల icon) click చేయండి.
ఇక్కడ Ctrl+V చేసి పంపండి.

అది చూసి ఎక్కడ తప్పు ఉందో చెప్పి, సరిచేసిన file ఇస్తాను.

Console కూడా చూడాలనుకుంటే: browser లో కొత్త tab open చేసి, మీ ...vercel.app address open చేయండి (address bar లో vercel.com/... ఉండకూడదు), అక్కడ Ctrl+Shift+J → Ctrl+Shift+R.

const searchInput = document.getElementById("searchInput"); const searchType = document.getElementById("searchType"); const searchBtn = document.getElementById("searchBtn"); const stateFilter = document.getElementById("stateFilter"); const
Pasted · 371 lines

సమస్య దొరికింది: renderCompanies function మొత్తం delete అయిపోయింది. Results చూపించేది అదే. తిరిగి పెట్టడానికి ఆ code సిద్ధం చేస్తున్నాను.

render.js లో ఆ function ఉంది. ముందు చెప్పిన replace step లో select చేయడం సులభంగా తప్పే అవకాశం ఉంది, అందులో ఈ భాగం కూడా పోయింది. ఈసారి ఏమీ delete చేయక్కర్లేదు, paste చేస్తే చాలు.

render.js code మొత్తం copy చేయండి.
GitHub → script.js → ✏️
// Search button అనే line వెతకండి (file చివర్లో ఉంటుంది).
ఆ line పైన ఖాళీ line పెట్టి, Ctrl+V చేయండి.
Commit changes → 1 నిమిషం → site లో Ctrl+Shift+R.

ఇప్పుడు companies list కనిపించాలి. తర్వాత test చేయండి:

kaveria
blupeak
everline foods
zzzz

💡 Video కోసం note చేసుకోండి: "Code replace చేస్తుంటే renderCompanies delete అయింది, page 'Loading...' దగ్గర ఆగిపోయింది." ఇది మీకు నిజంగా జరిగిన problem, దాన్ని ఎలా కనుక్కున్నారో చెప్పవచ్చు.

ఏం కనిపిస్తుందో చెప్పండి.

okasari code motam ichey a issue unadu

పూర్తి script.js ఒకే file గా తయారు చేసి, run చేసి test చేస్తాను.

ఇదిగో పూర్తి script.js. Spelling search, results చూపే code అన్నీ ఇందులో ఉన్నాయి. 2 sample companies తో test చేశాను: kaveria, everline foods, zzzz సరిగ్గా వచ్చాయి.

File open చేసి మొత్తం copy చేయండి.
GitHub → script.js → ✏️
Ctrl+A → Delete → Ctrl+V
Commit changes → 1 నిమిషం → site లో Ctrl+Shift+R

మార్పులు: code చిన్నది చేశాను. CSV load fail అయితే file upload అడిగే భాగాన్ని తీసి, simple message పెట్టాను, ఎందుకంటే customers ని CSV అడగకూడదు.

పైన "600 company records loaded" అని కనిపిస్తే అంతా పనిచేస్తున్నట్టే. ఇంకా "Loading..." ఉంటే:

index.html లో చివర <script src="script.js"></script> ఉందా చూడండి.
Vercel → Deployments లో latest Ready గా ఉందా చూడండి.

ఏం కనిపిస్తుందో చెప్పండి. పనిచేస్తే తర్వాత README, AI chats, video.

kaveria kakunda inka edanna ivvu

ఇవి మీ list లో ఉన్న companies తో try చేయండి:

Type చేయండి	ఏం రావాలి	ఏం test అవుతుంది
blupeak	Bluepeak companies	అక్షరం మిస్ అవ్వడం
sahyadria	Sahyadriya companies	అక్షరం మిస్ అవ్వడం
zephyrus helthcare	Zephyrus Healthcare	రెండు words లో ఒకటి తప్పు
vasundra steels	Vasundhra Steels	spelling తప్పు
udyan textiles	Udayan Textiles	spelling తప్పు
everline foods	Quillon Agro India	పాత పేరు
U91543WB1991PTC100411	Quillon Agro India	company number
qwerty	"No matching companies"	match లేనప్పుడు

Filter test: kaveriya foods type చేసి State లో Karnataka select చేయండి. ఒక్క company రావాలి.

ఏదైనా తేడాగా వస్తే, ఏం type చేశారో, ఏం వచ్చిందో పంపండి.

companies anni names to type chesa check chesa..ilter test: kaveriya foods type చేసి State లో Karnataka select చేయండి. ఒక్క company రావాలి.
ఏదైనా తేడాగా వస్తే, ఏం type చేశారో, ఏం వచ్చిందో పంపండి. idi iste 3 companies amtch ayinattu istundi

3 రావడం సరైనదే, State filter select చేయకముందు అయితే. మీ list లో "Kaveriya Foods" పేరుతో 3 companies ఉన్నాయి:

State	Company Number	Status
Uttar Pradesh	U62755UP2012PTC104658	Active
Karnataka	U93910KA2020PTC106165	Active
Gujarat	U86838GJ2023PLC122194	Under Liquidation

ఇప్పుడు State dropdown లో Karnataka select చేయండి. ఒక్క company (U93910KA2020PTC106165) మాత్రమే కనిపించాలి.

1 వస్తే: filter సరిగ్గా పనిచేస్తోంది ✅
Karnataka select చేశాక కూడా 3 వస్తే: screenshot పంపండి, ముఖ్యంగా State column కనిపించేలా.

💡 ఇది video లో చూపించడానికి మంచి example: ఒకే పేరుతో 3 companies ఉన్నా, state, number, status చూసి ఏది ఏదో తెలుసుకోవచ్చు. Task లో "tell two similar companies apart" అని అడిగింది ఇదే.

U93910KA2020PTC106165) idi search bar lo ivvali ante ga ala cheste result 1 vachindi ..alan state karnataka pettanu

అది కూడా సరైన result ✅ కానీ number తో search చేస్తే ఎలాగూ ఒక్కటే వస్తుంది, కాబట్టి filter test అవ్వదు.

Filter test ఇలా చేయండి:

Reset filters click చేయండి.
Search bar లో kaveriya foods అని పేరు type చేయండి → 3 రావాలి.
State లో Karnataka select చేయండి → 1 రావాలి.

Number (U93910KA2020PTC106165) search bar లో ఇవ్వడం company number search test. అది కూడా pass అయింది.

Filter కూడా పనిచేస్తే main features అన్నీ ready. తర్వాత phone లో ఒకసారి site open చేసి, cards సరిగ్గా కనిపిస్తున్నాయో చెప్పండి.

wow exactly what u say that will given

Super! 🎉 మీ search, filters పనిచేస్తున్నాయి. Deadline రేపు (Friday) రాత్రి 11:59, చివరి నిమిషం దాకా ఆగకండి.

మిగిలినవి:

Phone check: site open చేసి cards, filters సరిగ్గా ఉన్నాయో చూడండి. చాలా పొడవైన text కూడా type చేసి చూడండి.
README: project ఏం చేస్తుంది, live link, files ఏమిటో 5-6 lines మీ మాటల్లో రాయండి.
AI chats: ఈ chat, ChatGPT chat రెండూ .md గా ai-chats/ folder లో పెట్టండి. GitHub లో Add file → Upload files వాడవచ్చు.
Video (5 నిమిషాలు): camera on, screen share, script చదవకూడదు. Points:
Search demo (తప్పు spelling, పాత పేరు, filter)
Flow: CSV load → type → score → sort → చూపడం
Decision: పెద్ద words కి 2 తప్పులు మాత్రమే allow
Problem: renderCompanies delete అవ్వడం, ఎలా కనుక్కున్నారు
Submit: Vercel link, GitHub link, chat links, video. Links Incognito లో check చేయండి.

Video కి ముందు practice కావాలంటే, నేను interviewer లా ప్రశ్నలు అడుగుతాను, మీరు మీ మాటల్లో చెప్పండి. మొదటి ప్రశ్న: kaveria అని type చేస్తే Kaveriya ఎలా దొరుకుతుంది?

actually manam a link kuda provide cheyale ga read me lo direct ga open avvadaniki

అవును, పెట్టడం మంచిది. Task లో submit చేయమన్నది live link; README లో పెడితే code చూసేవాళ్ళు నేరుగా open చేయగలరు.

GitHub → README.md → ✏️ (లేకపోతే Add file → Create new file → README.md), ఇది paste చేయండి:

markdown
# FileSure Company Search

**Live site:** https://YOUR-LINK.vercel.app

YOUR-LINK.vercel.app బదులు మీ అసలు link పెట్టండి (Vercel project → Domains). తర్వాత Commit changes చేసి, README లో link click చేసి చూడండి.

దాని కింద మీ మాటల్లో ఇవి రాయండి:

ఇది ఏం చేస్తుంది
Features (spelling search, పాత పేరు, number, filters)
Local లో ఎలా run చేయాలి (VS Code Live Server)

Submit form లో Live link field లో కూడా ఇదే link ఇవ్వాలి.

idi ela cheyali

README లో link పెట్టడం గురించి అయితే:

Link copy: Vercel లో మీ project open చేసి, Domains కింద ఉన్న ...vercel.app link copy చేయండి.
GitHub: మీ repo మొదటి page కి వెళ్ళండి.
README.md ఉంటే దాన్ని click చేసి ✏️ నొక్కండి. లేకపోతే Add file → Create new file, name దగ్గర README.md type చేయండి.
Paste:
markdown
# FileSure Company Search

**Live site:** మీ-link-ఇక్కడ

## Features
- Search by company name, old name or company number
- Works with small spelling mistakes
- Filter by state and status

## Files
- index.html: page structure
- style.css: design
- script.js: loads the CSV and searches it
- companies.csv: company data
మీ-link-ఇక్కడ బదులు మీ link paste చేయండి (https:// తో).
పైన Commit changes → మళ్ళీ Commit changes.

మీరు అడిగింది వేరే step గురించి అయితే (video, AI chats, submit), ఏదో చెప్పండి.

https://filesure-company-search-snowy-seven.vercel.app/ idaa

అవును, అదే మీ live link ✅ నేను open చేస్తే login అడగకుండా page వచ్చింది. (నాకు JavaScript run అవ్వదు కాబట్టి "Loading..." కనిపిస్తుంది. మీకు list కనిపిస్తే పర్వాలేదు.)

README లో ఆ line ఇలా పెట్టండి:

markdown
**Live site:** https://filesure-company-search-snowy-seven.vercel.app/

Commit changes చేయండి. Submit form లో Live link field లో కూడా ఇదే ఇవ్వండి.

చివరిగా ఈ link ని phone లో, mobile data తో ఒకసారి open చేసి, companies list load అవుతుందో చూడండి.

kaveria foods that example ni nenu chusa ph lo correct gane ichindi ok na

అవును, perfect ✅ Phone లో కూడా సరైన result వస్తే search, mobile రెండూ పనిచేస్తున్నాయి.

ఇక code లో పెద్ద మార్పులు చేయకండి. ఇప్పుడు ఈ order లో:

README commit
Video record (5 నిమిషాలు, camera on, script లేకుండా)
AI chats (ఇది, ChatGPT ది) .md గా ai-chats/ లో upload
Submit: రేపు సాయంత్రం లోపే పంపేయండి, 11:59 దాకా ఆగకండి

Video start చేసే ముందు చెప్పండి, ఏం చూపించాలో చిన్న points గా గుర్తు చేస్తాను.

naku ippude asalu chat ni ela share cheyali

Looking up how to share a chat and export it.

Claude app లో chat share చేసే సరైన steps check చేసి చెప్తాను.

Browser (claude.ai) లో ఈ chat open చేసి:

పైన కుడివైపు Share click చేయండి.
Public link option select చేసి link create చేసి, Copy link చేయండి. వాళ్ళ email తెలియదు కాబట్టి, specific people కంటే public link కావాలి.
ఆ link ని Incognito లో open చేసి, login లేకుండా కనిపిస్తుందో చూడండి.

గుర్తుంచుకోండి:

Link లో share చేసిన సమయం వరకు ఉన్న chat మాత్రమే ఉంటుంది. కాబట్టి అన్నీ అయ్యాక share చేయండి, లేదా తర్వాత update చేయండి. support.claude.com
Public link ఎవరి దగ్గర ఉంటే వాళ్ళు open చేయవచ్చు. support.claude.com
కొన్ని కొత్త chats లో share చేస్తే copy అవుతుంది, అందులో files, images, కొన్నిసార్లు పొడవైన paste చేసిన text ఉండకపోవచ్చు. support.claude.com

అందుకే .md export తప్పనిసరి: chat export extension తో download చేసి, మీ messages, paste చేసిన code ఉన్నాయో చూసి, GitHub లో Add file → Upload files → ai-chats/claude-chat.md గా పెట్టండి.

ChatGPT లో కూడా ఇలాగే Share → Copy link, ఇంకా .md export చేయండి.






Draggable item chatgpt:conversation:6b356f47-aa64-83ee-b945-fef08bb24d7a was dropped.


Draggable item chatgpt:conversation:6b356f47-aa64-83ee-b945-fef08bb24d7a was dropped.
