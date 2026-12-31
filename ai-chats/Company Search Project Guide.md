**You:**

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

* * *

**ChatGPT:**

Definitely! 😊 Ee FileSure company ichina project ni manam step by step complete cheddam. Nuvvu tension padaku. Nenu neeku **oka step chepthanu, nuvvu complete chesaka "nxt" ani cheppu.** Appudu next step ki veldham.

Ee project important because company vaallu project functionality tho paatu **AI ni nuvvu ela use chesav, AI mistakes ela identify chesav, ela correct chesav** ani kuda evaluate chestaru.

## 1. Manam build cheyaboye project

**FileSure – Company Search** · (Take-home project)

![How to navigate Firmable](https://images.openai.com/static-rsc-4/jN2g1ylrdzKA3RGvlfeA8EpzK7Q6jrjd-p9a8vLPnOY7oSEhwjsl6s7Dt8R_FAmn0i5ZTRohuvRZGbpwTUh7GTLaDYRbl9ZKpKKj2Uslf5_VULPCB-yISzBevLRFKcVu5sID7fOrhoaPQ8PnLzwXXyy0j50yaUYtmVi0a6OF07I?purpose=inline)

**Main features**

- Company name search.
- Spelling mistakes unna kuda correct company find cheyali.
- Old company name search.
- Company number search.
- State and company status filters.
- Similar company names ni distinguish cheyadaniki details.
- No results vachinappudu helpful message.
- Mobile and laptop responsive design.

**My suggested technology:**

- HTML – page structure
- CSS – professional design
- JavaScript – search, filters and fuzzy matching
- CSV – company database
- GitHub – code repository
- GitHub Pages – free hosting

Streamlit kanna ee project ki HTML, CSS, JavaScript better choice. Lightweight ga, fast ga, professional website laga build cheyochu.

## 2. Deadline

Friday, 1 January 2027, 11:59 PM IST.

Manam four deliverables complete cheyyali:

1. Live website link.
2. Public GitHub repository.
3. Complete AI conversations in `ai-chats` folder as Markdown files, plus share links.
4. Maximum 5–10 minutes project demonstration video.

## Step 1 – Download the company dataset

First, download the original CSV file given by the company.

**companies.csv**

Company-provided dataset · 600 fictional companies

Download CSV

After downloading, upload that CSV file here in our chat. I'll inspect its actual columns and data before we design the search logic. We shouldn't assume the CSV structure.

**One question:** Are you currently using a laptop, or do you have only your mobile phone? This will help me choose the easiest development process.

We'll go one step at a time. Don't start coding yet. ❤️

Also, keep this original AI conversation. FileSure requires your actual, unedited AI chat history, not an AI-generated summary. 

> Interactive content unavailable: MemoryCite

* * *

**You:**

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
And also asalu project enti ani kuda explain chey clear ga

* * *

**ChatGPT:**

First, ee project enti, enduku company manaki ichindi, manam em build cheyyali anevi simple Telugu + English lo clear ga explain chestha. Tarvatha practical development start cheddam.

# 1. Asalu FileSure project enti?

Ee project peru **Company Search Application**.

Imagine cheyyi: oka CA (Chartered Accountant) ki oka company details kavali. Aa company registered name:

`ABC Technologies Private Limited`

But CA search box lo ila type chesadu:

`ABC Tech`

Leda spelling mistake tho:

`ABc Tecnologies`

Normal search system exact name match ayithe result dorakadu.

**Manam build cheyyalsina application** enti ante, user company name correct ga type cheyakapoyina, spelling mistake unna, old company name tho search chesina correct company ni identify chesi chupinchali.

Idi simple Google-style search kaadu. Idi **intelligent company search system**.

## 2. Real-life example

![Data Appending Services | Enrich Your Database | Acelerar | Acelerar](https://images.openai.com/static-rsc-4/QeMipLr3ukppqRVCYDtrw8Nx3MpxaeFpnGYcY5fs2ZoTLbp4qZJfBRXv_X0KnDsAmStRcJkVMO6txxXRencHFCIaz2mkErAc3PYGJAj3uU1Zf82cRwdNtDE3pNKsTTtYTbVEPjk30vxWj7yS7IINQe971qPX-cYJByqwdTkMwtc?purpose=inline)

Suppose CSV lo ee companies unnayi (illustrative examples only):

| Company name | State | Status |
| --- | --- | --- |
| ABC Technologies Pvt Ltd | Telangana | Active |
| ABC Technology Solutions Ltd | Karnataka | Active |
| XYZ Software Pvt Ltd | Andhra Pradesh | Inactive |

User `ABC Tech` ani search chesthe, application matching companies ni chupinchali.

User `ABC Tecnologies` ani spelling mistake tho search chesina, first company ni identify cheyyagalagali.

User company number enter chesina direct ga company find avvali.

# 3. Company ichina requirements enti?

Manam five important features implement cheyyali.

![Search Bar Images | Free Photos, PNG Stickers, Wallpapers & Backgrounds - rawpixel](https://images.openai.com/static-rsc-4/artgiCyO8n0bEV8Bkjsa6zk139Q2xixbRAdSUJ-uVYcCzEmqSERAGegT0JPdAZk1P6qC2hI2M7mXiobiC_CYjXMdlOthTcK9Xl7UhlT0MYmLHdv-QnRYTuT1UFPr0bZVJzYpBVQ2ef7JeVrFFgz97Uo2fhiizm8DDc2gUAhKlpY?purpose=inline) · **1. Smart Search**

Company name, old name, company number tho search cheyyali. Spelling mistakes kuda handle cheyyali.

---

![Madura Coats Private Limited - 2026 Insights](https://images.openai.com/static-rsc-4/PG3dzxY6TZgw9VME2mgb42Sc04AzKi0kwElQ2K0GVb8rOILXebnY69NGS4p8WAQld2wE1na_vJ8n-G4pVIZcT5cde6XRcjdpmVCLngLBu1ecfuAVTUjmlNN9FIwCra_Zmu9pZJftAKZH5O5Js82BW3_kLJsZtAtjDFOwVCqdKUk?purpose=inline) · **2. Company Details**

Similar names unna companies ni separate ga identify cheyyadaniki company number, state, status, registered name chupinchali.

---

![Dashboard Overview - ClickerVolt Help](https://images.openai.com/static-rsc-4/wnrn_ZBbvnYPoCm3wmk0Sha9wlF08Sv0DV9GIKucxod2moGfQp3ze0XZDpi5fEaWWuutQ5Fvlec12DNgTgmWHlYDEdIWKb2lbjB05Ut2nM2tXiUDTuH1eph9zbt6ZZ5s7bq0_W3W2JCgnp2DVEisBP80dRE15v-64Zs2mDgvQNE?purpose=inline) · **3. Filters**

State and company status (Active / Inactive etc. CSV lo unna actual statuses) filter cheyyali.

---

![Empty State No Results Found](https://images.openai.com/static-rsc-4/KIowojlpASL4qTqbsrlJuThzzjZHkQwmMWd83Hhqu0YaL5n7063pUSEMBH8IM5-c0Wf0KNr-q5vZU8RDTuzyoGpuaJ_-tyio0LLM1HFiySrI5LNaVwicQ9j6sB3bJ9PjH01oCfLlncS4DuAdLVrVZL_qmu3B_41r9kcdFSJmCF7ApwEfsERMf75DKAN6B3pC?purpose=inline) · **4. No Results Message**

Company dorakakapothe "No companies found" ani chupinchi, spelling check cheyyamani suggest cheyyali.

---

![The Ultimate Guide to Making Responsive Design with Bubble](https://images.openai.com/static-rsc-4/x6alxer0gX_LC3wGEyx3ptPbMCW8vHG7yT99G8Q9CXwSnPvZen8mReUhFTvq0xO0TZXcHgosHSGsezU8saabIAdibSLbpoyfuz9Ul_y0F-jDtuePvzbgs6zqiXrlTsgh9rESH30ysbG-EpbqZMX08aFidk3MIflzB_o9rLyJ6Vw?purpose=inline) · **5. Responsive Design**

Laptop and mobile rendu devices lo website neat ga work avvali.

# 4. Manam ela develop chestham?

Naa suggestion: HTML + CSS + JavaScript use cheddam.

**Project architecture**

**User**

Company name / number enter chestharu

↓

**Search Engine – JavaScript**

Exact search + fuzzy search + old name search

↓

**CSV Database**

600 company records

↓

**Matching Company Results**

Company details + filters

### Technologies enduku use chestham?

| Technology | Purpose |
| --- | --- |
| HTML | Website structure |
| CSS | Professional UI design |
| JavaScript | Search and filtering |
| Fuse.js | Spelling mistakes / fuzzy matching |
| CSV | Company database |
| GitHub | Store project code |
| GitHub Pages | Publish website free ga |

# 5. Development process – step by step

Manam ee order lo complete chestham.

1. **Download dataset**
  Company ichina `companies.csv` download chesi, columns and records inspect chestham.
2. **Create GitHub repository**
  Repository name: `filesure-company-search`.
3. **Build website design**
  Search bar, company results, filters, professional colours and responsive layout create chestham.
4. **Implement smart search**
  Exact matching, old names, company number, spelling mistakes handle chestham.
5. **Add filters**
  State and status filters implement chestham.
6. **Test the application**
  Correct search, wrong spelling, empty search, long input, similar company names, mobile view test chestham.
7. **Deploy website**
  GitHub Pages lo publish chesi public link generate chestham.
8. **Prepare submission**
  AI chat Markdown exports, chat share links and project demonstration video ready chestham.

# 6. Company evaluation ela untundi?

| Evaluation | Marks |
| --- | --- |
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |
| **Total** | **100** |

Important: AI use cheyyadam allowed. Kaani AI ichina code ni blindly accept cheyyakudadhu. Test chesi mistakes identify chesi fix cheyyali.

Example: AI fuzzy search implement chesindi. Kaani company number search wrong results isthe, manam test chesi exact company-number matching ki priority ivvali. Ila real examples ni record chesukovali. Video lo kuda actual AI mistake and correction chupinchali.

# 7. Ippudu mana first practical step

(Step 1 – Start here)

Company original CSV download cheyyi:

**companies.csv**

Official FileSure dataset

Download company dataset

Download ayyaka aa CSV ni ee chat lo attach cheyyi. Nenu actual columns, company names, old names, company numbers inspect chesi next step chepthanu.

**Oka important question:** Nuvvu project develop cheyadaniki ippudu laptop use chesthunnava, leka mobile phone matrame available ga undha?

Manam previous projects lagaane **one step at a time – nuvvu complete chesaka "nxt"** ani cheppu. Ee project ni interview ki confidently explain cheyyagalige level lo build cheddam! ❤️

* * *

**You:**

**Take-home project**



**Company search**

**Send it byFriday, 1 January at 11:59 pm India time2 days left**

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video** and also give these particulars also

* * *

**ChatGPT:**

Sure! FileSure project submission lo ee **4 particulars** compulsory. Manam project complete chesina tarvatha anni submit cheyyali.

## FileSure – Final submission checklist

**1. Live page** · (Required)

Website public link. Anyone should be able to open and use the Company Search application without login.

Example: `https://your-project.pages.dev`

---

**2. GitHub repository** · (Required)

Public repository containing:

- index.html
- style.css
- script.js
- companies.csv
- README.md
- ai-chats folder

---

**3. AI chats** · (Required)

- Complete ChatGPT conversation share links.
- Original, unedited Markdown exports.
- Save Markdown files inside `ai-chats` folder.
- Include your own prompts and messages.

---

**4. Project demonstration video** · (Required)

- Around 5 minutes (maximum 10).
- Screen sharing and camera ON.
- Demonstrate search, filters and results.
- Explain architecture and your decisions.
- Show one genuine AI mistake and how you fixed it.

## Submission details we need to prepare

| Particular | What we will submit |
| --- | --- |
| Project name | FileSure Company Search |
| Live URL | After deployment |
| GitHub URL | After repository creation |
| AI chat links | Original conversation share links |
| AI chat files | `.md` files |
| Video | Recorded project demo |

**Important:** Ee four items lo okkati missing aina project review avvadu ani company explicitly cheppindi.

## Mana next step

First CSV dataset download chesi upload cheyyi. Actual data inspect chesaka development start cheddam.

One by one complete chesi, last lo ee four particulars submission-ready ga verify cheddam. ❤️

* * *

**You:**

na chat anta chuste vadu naku job ivvadu..so nv last lo aduguta appudu chat ant okasari ivvu ok na

* * *

**ChatGPT:**

Okay! 😊 Deal.

Manam first project complete cheddam. Last lo nuvvu adiginappudu AI chat submission gurinchi help chestha.

Oka important point: FileSure original, unedited AI chats adigindi. Kabatti actual conversation ni Markdown format lo export cheddam; fake transcript create cheyyamu.

**Ippudu project meeda focus cheddam.** Nuvvu tension padakunda step by step guide chestha. ❤️

* * *

**You:**

give me a step-1

* * *

**ChatGPT:**

## Step 1 – Download the company dataset

First, manam FileSure company ichina original 600 companies CSV file download cheyyali.

**companies.csv**

FileSure official dataset

Download CSV

**Download ayyaka:**

1. Laptop lo Downloads folder open cheyyi.
2. `companies.csv` file undho check cheyyi.
3. Aa file ni ee chat lo upload cheyyi.

**Enduku?** CSV lo actual company names, old names, company numbers, states, statuses ela unnayo inspect chesi search functionality design chestham.

Complete ayyaka **"Done"** ani cheppu. Next step ki veldham! 😊

* * *

**You:**

companies ani undi..dani ni companies.csv ani rename cheyala

* * *

**ChatGPT:**

Avunu 😊 Rename cheyyi.

File name `companies` ani undi, extension `.csv` already undho check cheyyali.

1. File meeda right-click cheyyi.
2. Rename select cheyyi.
3. `companies.csv` ani pettu (extension already `.csv` ayithe malli add cheyyaku).
4. Enter press cheyyi.

**Important:** File Excel icon tho open avuthunna kuda okay. CSV format lo undali.

Rename chesaka file ni ikkada upload cheyyi. Next step start cheddam! 👍

* * *

**You:**

companies.csv.csv

* * *

**ChatGPT:**

Excellent! 😊 CSV file successfully uploaded. Nenu dataset check chesanu.

(Step 1 completed)

## Dataset verification

**600**

Companies

**7**

Columns

**Actual CSV columns**

1. `company_number`
2. `name`
3. `old_name`
4. `state`
5. `incorporated`
6. `status`
7. `paid_up_capital_inr`

Example company records:

| Company | State | Status |
| --- | --- | --- |
| Chandika Textiles Private Limited | Uttar Pradesh | Strike Off |
| Bluepeak Infra India Limited | Rajasthan | Active |
| Kaveriya Trading India Private Limited | Tamil Nadu | Strike Off |

Mana application lo ee seven fields use chestham. Old names and company numbers kuda search cheyochu.

**Small correction:** Nee uploaded file name `companies.csv.csv` ga undi. Actual CSV data correct ga undi, so worry avvaku. Later GitHub lo `companies.csv` ani correct name tho upload cheddam.

## Step 2 – Create GitHub repository

Ippudu GitHub open cheyyi:

[Open GitHub – Create New Repository](https://github.com/new?utm_source=chatgpt.com)

1. Repository name: `filesure-company-search`
2. Description: `Intelligent Company Search Application for FileSure`
3. Public select cheyyi.
4. Add README: tick cheyyi.
5. Click **Create repository**.

![Build Your First App in 2026 (No Coding Needed)](https://images.openai.com/static-rsc-4/Ozkj1o4wI_-UD6E0MpwIiTC7z8HavdRp8X_l-uYjLAUa5B1YcWI3iLkGTTJHeR7hVGLInuYxJqu7TIyeYbrztvGqJh0dbPEf5M2u2DHN3cIQbYNkiAKhg7pmJmm5yjUiCVlLBGR5eSWsREvOQv311y4vp1jA797IvmoSYxm9D5Q?purpose=inline)

Repository create chesaka screenshot pampinchu.

Appudu next step cheptha. One step at a time! ❤️

* * *

**You:**

give the front end code for designing

* * *

**ChatGPT:**

Sure! 😊 Ippudu mana **FileSure Company Search** application ki professional frontend design create cheddam.

Manam design ni ordinary student project laga kakunda, real company website laga build chestham.

## Step 3 – Create the frontend

**Design plan:**

![Web Application/Dashboard Design by Md. Shahadat Hussain | Dribbble](https://images.openai.com/static-rsc-4/7xGWlpXczd_C4vPukgby5-za24ciVivgoE-nJWHIEnQ_26QsRCIoHDgmDbWcRTn3rhYzqwMbysec1lC81h0UDX_aqZSs1RkK9ihECPU9UJZOQtwCT6FqDgaEIqbKEQKEPx_8el8R_LnOwEIUryxDbkx2eQtuYJjv63leq8bx964?purpose=inline)

Features:

- Professional FileSure branding.
- Large company search bar.
- State and status filters.
- Company results with clear details.
- Active / Strike Off status labels.
- Responsive mobile design.
- Empty search and no-results messages.

**First create one file: `index.html`**

GitHub repository lo `Add file` → `Create new file` click chesi filename `index.html` pettu.

Then below code paste cheyyi.

## `index.html` – Complete code

```html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FileSure | Company Search</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/fuse.js@7.0.0"></script>

  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: #f5f7fb;
      color: #17243a;
    }

    header {
      background: #fff;
      border-bottom: 1px solid #e7ebf2;
      padding: 19px 7%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 25px;
      font-weight: 800;
      color: #163b70;
      letter-spacing: -1px;
    }

    .logo span { color: #2786dc; }

    .header-tag {
      color: #607087;
      font-size: 13px;
    }

    .hero {
      background: linear-gradient(120deg, #102c53, #1d5289);
      color: white;
      padding: 65px 20px 75px;
      text-align: center;
    }

    .eyebrow {
      color: #b9d9ff;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
      margin-bottom: 17px;
    }

    .hero h1 {
      font-size: clamp(30px, 5vw, 46px);
      letter-spacing: -1.5px;
      margin-bottom: 14px;
    }

    .hero p {
      color: #d4e3f5;
      font-size: 15px;
      line-height: 1.7;
    }

    .search-area {
      max-width: 850px;
      margin: 32px auto 0;
      padding: 0 12px;
    }

    .search-box {
      display: flex;
      background: white;
      padding: 7px;
      border-radius: 12px;
      box-shadow: 0 12px 35px #061d3b40;
    }

    .search-box input {
      flex: 1;
      min-width: 0;
      border: none;
      outline: none;
      padding: 15px;
      font-size: 15px;
      font-family: inherit;
      color: #17243a;
    }

    .search-box button {
      background: #247bd0;
      color: white;
      border: none;
      padding: 0 25px;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
    }

    .search-box button:hover { background: #1768b8; }

    .hint {
      text-align: left;
      font-size: 12px;
      color: #c9d9eb;
      margin: 12px 5px 0;
    }

    main {
      max-width: 1100px;
      margin: 42px auto;
      padding: 0 22px;
    }

    .section-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 22px;
    }

    .section-heading h2 {
      font-size: 21px;
      letter-spacing: -.5px;
    }

    #data-status {
      font-size: 12px;
      color: #64748b;
    }

    .filters {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 14px;
      margin-bottom: 25px;
    }

    .filters select {
      width: 100%;
      padding: 13px;
      border: 1px solid #dce3ed;
      border-radius: 9px;
      background: white;
      font-family: inherit;
      color: #34445c;
      outline: none;
    }

    .clear-btn {
      border: 1px solid #dce3ed;
      background: white;
      padding: 0 19px;
      border-radius: 9px;
      cursor: pointer;
      color: #40536d;
      font-family: inherit;
    }

    .results-info {
      color: #65758b;
      font-size: 13px;
      margin-bottom: 14px;
    }

    #results {
      display: grid;
      gap: 13px;
    }

    .company-card {
      background: white;
      border: 1px solid #e5eaf1;
      border-radius: 12px;
      padding: 21px;
      display: flex;
      justify-content: space-between;
      gap: 20px;
      transition: .2s;
    }

    .company-card:hover {
      border-color: #9bbfe5;
      box-shadow: 0 5px 18px #183c6810;
      transform: translateY(-2px);
    }

    .company-name {
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 9px;
      color: #183b68;
    }

    .company-number {
      color: #718096;
      font-size: 12px;
      margin-bottom: 13px;
    }

    .details {
      display: flex;
      flex-wrap: wrap;
      gap: 9px 20px;
      color: #52647b;
      font-size: 13px;
    }

    .status {
      display: inline-block;
      padding: 6px 11px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      height: fit-content;
    }

    .active {
      background: #e6f6ed;
      color: #16834c;
    }

    .inactive {
      background: #fff0e8;
      color: #bd592b;
    }

    .empty {
      text-align: center;
      background: white;
      border: 1px dashed #cbd5e1;
      border-radius: 13px;
      padding: 55px 20px;
      color: #64748b;
    }

    .empty h3 {
      color: #263d5c;
      margin-bottom: 10px;
    }

    .empty p {
      font-size: 13px;
      line-height: 1.7;
    }

    footer {
      text-align: center;
      padding: 25px;
      border-top: 1px solid #e5eaf1;
      color: #718096;
      font-size: 12px;
      background: white;
    }

    @media(max-width: 600px) {
      header { padding: 16px 5%; }
      .header-tag { font-size: 11px; }
      .hero { padding: 48px 12px 60px; }
      .search-box input { padding: 12px 8px; font-size: 13px; }
      .search-box button { padding: 0 13px; font-size: 12px; }
      main { margin: 28px auto; padding: 0 15px; }
      .filters { grid-template-columns: 1fr; }
      .clear-btn { padding: 12px; }
      .company-card { padding: 16px; }
      .section-heading { align-items: flex-start; flex-direction: column; }
    }
  </style>
</head>

<body>

<header>
  <div class="logo">File<span>Sure</span></div>
  <div class="header-tag">Company Intelligence Platform</div>
</header>

<section class="hero">
  <div class="eyebrow">INDIAN COMPANY DIRECTORY</div>
  <h1>Find the right company.<br>With confidence.</h1>
  <p>Search Indian companies by name, previous name or company number.</p>

  <div class="search-area">
    <div class="search-box">
      <input id="searchInput"
        type="search"
        placeholder="Enter company name or company number..."
        maxlength="200"
        autocomplete="off">
      <button id="searchButton">Search</button>
    </div>
    <div class="hint">Tip: Try a partial name, previous name or company number.</div>
  </div>
</section>

<main>
  <div class="section-heading">
    <h2>Company Directory</h2>
    <span id="data-status">Loading company records...</span>
  </div>

  <div class="filters">
    <select id="stateFilter">
      <option value="">All States</option>
    </select>

    <select id="statusFilter">
      <option value="">All Statuses</option>
    </select>

    <button class="clear-btn" id="clearButton">Clear filters</button>
  </div>

  <div class="results-info" id="resultsInfo">
    Start by searching for a company.
  </div>

  <div id="results">
    <div class="empty">
      <h3>Search the company directory</h3>
      <p>Enter a company name or number to find matching records.</p>
    </div>
  </div>
</main>

<footer>
  FileSure Company Search · Company information directory
</footer>

<script>
  let companies = [];
  let fuse;

  const searchInput = document.getElementById("searchInput");
  const stateFilter = document.getElementById("stateFilter");
  const statusFilter = document.getElementById("statusFilter");
  const results = document.getElementById("results");
  const resultsInfo = document.getElementById("resultsInfo");

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function loadCompanies() {
    Papa.parse("./companies.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,

      complete: function(data) {
        companies = data.data.filter(c => c.company_number && c.name);

        fuse = new Fuse(companies, {
          keys: [
            { name: "name", weight: 0.65 },
            { name: "old_name", weight: 0.25 },
            { name: "company_number", weight: 0.10 }
          ],
          threshold: 0.38,
          ignoreLocation: true,
          includeScore: true
        });

        populateFilters();

        document.getElementById("data-status").textContent =
          companies.length + " company records loaded";
      },

      error: function() {
        document.getElementById("data-status").textContent =
          "Could not load company data";
      }
    });
  }

  function populateFilters() {
    const states = [...new Set(companies.map(c => c.state).filter(Boolean))].sort();
    const statuses = [...new Set(companies.map(c => c.status).filter(Boolean))].sort();

    states.forEach(state => {
      stateFilter.add(new Option(state, state));
    });

    statuses.forEach(status => {
      statusFilter.add(new Option(status, status));
    });
  }

  function renderResults() {
    if (!fuse) return;

    const query = searchInput.value.trim();
    const state = stateFilter.value;
    const status = statusFilter.value;

    if (!query && !state && !status) {
      resultsInfo.textContent = "Start by searching for a company.";
      results.innerHTML = `
        <div class="empty">
          <h3>Search the company directory</h3>
          <p>Enter a company name or number to find matching records.</p>
        </div>`;
      return;
    }

    let matches;

    if (query.length >= 2) {
      const exactNumber = companies.filter(c =>
        c.company_number.toLowerCase() === query.toLowerCase()
      );

      const fuzzyMatches = fuse.search(query).map(item => item.item);
      matches = [...exactNumber, ...fuzzyMatches.filter(c =>
        !exactNumber.includes(c)
      )];
    } else if (query.length === 1) {
      matches = companies.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.company_number.toLowerCase().includes(query.toLowerCase()) ||
        (c.old_name || "").toLowerCase().includes(query.toLowerCase())
      );
    } else {
      matches = [...companies];
    }

    matches = matches.filter(c =>
      (!state || c.state === state) &&
      (!status || c.status === status)
    );

    resultsInfo.textContent =
      matches.length + " matching companies found";

    if (matches.length === 0) {
      results.innerHTML = `
        <div class="empty">
          <h3>No companies found</h3>
          <p>Try checking the spelling, using a shorter company name,
          or searching with a company number.<br>
          You can also change or clear your filters.</p>
        </div>`;
      return;
    }

    results.innerHTML = matches.slice(0, 50).map(c => {
      const active = c.status.toLowerCase() === "active";

      return `
        <article class="company-card">
          <div>
            <div class="company-name">${escapeHTML(c.name)}</div>
            <div class="company-number">
              Company No: ${escapeHTML(c.company_number)}
            </div>
            <div class="details">
              <span>📍 ${escapeHTML(c.state)}</span>
              <span>📅 ${escapeHTML(c.incorporated)}</span>
              <span>Previous name: ${escapeHTML(c.old_name || "Not available")}</span>
              <span>Paid-up capital: ₹${Number(c.paid_up_capital_inr || 0).toLocaleString("en-IN")}</span>
            </div>
          </div>
          <span class="status ${active ? "active" : "inactive"}">
            ${escapeHTML(c.status)}
          </span>
        </article>`;
    }).join("");

    if (matches.length > 50) {
      resultsInfo.textContent += " · Showing first 50 results";
    }
  }

  searchInput.addEventListener("input", renderResults);
  document.getElementById("searchButton").addEventListener("click", renderResults);
  stateFilter.addEventListener("change", renderResults);
  statusFilter.addEventListener("change", renderResults);

  document.getElementById("clearButton").addEventListener("click", () => {
    searchInput.value = "";
    stateFilter.value = "";
    statusFilter.value = "";
    renderResults();
  });

  loadCompanies();
</script>

</body>
</html>

```

## Step 4 – Add the CSV file

Your project folder/repository should contain:

```text
filesure-company-search/
│
├── index.html
└── companies.csv
```

Upload the downloaded dataset into the repository with the exact filename `companies.csv` (not `companies.csv.csv`).

## Step 5 – Test the website

After adding both files, open the GitHub Pages preview later and test:

- Search a company name.
- Search a previous company name.
- Search a company number.
- Try a spelling mistake.
- Select a state.
- Select a status.
- Try an incorrect company name.

**Important:** This is our first working frontend version. We'll test the actual fuzzy-search accuracy and improve it before final deployment.

(Your next task)

First paste the code into `index.html` and save it.

Send me a screenshot after saving. Then we'll connect the dataset and test the application together. 😊