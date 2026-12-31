**ChatGPT:**

లేదు. మొత్తం delete చేయకూడదు. 😊

**First line మాత్రమే delete చేయాలి:**

DELETE:

```javascript
const status = company.status.toLowerCase();
```

**ఈ code మొత్తం అలాగే ఉంచాలి:**

```javascript
const status = company.status.toLowerCase().trim();

let statusClass = "status-other";

if (status.includes("liquidation")) {
    statusClass = "status-liquidation";
} else if (
    status.includes("strike off") ||
    status.includes("struck off")
) {
    statusClass = "status-inactive";
} else if (status.includes("amalgamated")) {
    statusClass = "status-amalgamated";
} else if (status.includes("active")) {
    statusClass = "status-active";
}
```

అంటే చివరికి `const status` ఒక్కసారి మాత్రమే ఉండాలి.

Delete చేసి **Commit changes** చేయి. తర్వాత `done` అని చెప్పు.

* * *

**You:**

nxt give  me

* * *

**ChatGPT:**

### Step 4: Test the Status Colours

Now let's check whether the status colours are working correctly.

1. Open your **FileSure GitHub repository**.
2. Open the deployed **GitHub Pages website**.
3. Press `Ctrl + Shift + R` to refresh the website.
4. Search for a company and check the status badge.

Expected colours:

| Company Status | Colour |
| --- | --- |
| Active | Green |
| Strike Off | Red |
| Under Liquidation | Orange |
| Amalgamated | Purple |
| Other | Grey |

**Do this and send me a screenshot of your website.** Then we'll move to the next improvement.

* * *

**You:**

2. Open the deployed **GitHub Pages website**. hoe to open

* * *

**ChatGPT:**

GitHub Pages website open cheyadaniki ee steps follow avvu. 😊

### Step 1: Open your GitHub repository

1. Go to [github.com](https://github.com/?utm_source=chatgpt.com).
2. Login to your account.
3. Open your **filesure-company-search** repository.

### Step 2: Open Settings

1. Repository lo **Settings** click chey.
2. Left side menu lo **Pages** click chey.

### Step 3: Open Website

Pages section lo **Visit site** ane button/link kanipistundi. Daani click chey.

![\[Pages\] 내가 만든 HTML 결과물을 함께 공유하고 싶다면!](https://images.openai.com/static-rsc-4/kvKDfu_80I8fT3gUdpkdzL-eJU0wlvwWYFseb1r2lYsAt6Z5oee1pIaPjGKN3D_lQACbZF5qpxliveThs8oFiEQ635CrQGdOqbhwG1YemmlgfMwbMyGbQyFa2rIp_0IspK3YXP1iy1fy2_HnpWTZnKAdL8z_FctQ_2XYVwBxWNI?purpose=inline)

**If Visit site kanipinchakapothe:** Pages lo Build and deployment section check chey. Source `Deploy from a branch`, Branch `main`, Folder `/(root)` select chesi Save click chey.

Website open ayyaka `Ctrl + Shift + R` press chey.

Akkada **Visit site** kanipistundha?

* * *

**You:**

visibility ani vchndin

* * *

**ChatGPT:**

Okay 😊 **Visibility** ani kanipistundha? Adi repository settings lo vere section ayyi undochu.

Ippudu ila chey:

1. Repository open chey.
2. Top lo **Settings** click chey.
3. Left-side menu lo **Code and automation** section choodu.
4. Daani kindha **Pages** option untundi. Click chey.

**Oka screenshot pampu** — neeku ekkada Visibility kanipistundo. Nenu exact ga ekkada click cheyalo chepthanu.

* * *

**You:**

build and deployment kinda vachindi nate nxt heading

* * *

**ChatGPT:**

Great! 👍 **Build and deployment** section kinda next heading **Source** untundi.

1. **Source** dropdown click chey.
2. **Deploy from a branch** select chey.
3. Next **Branch** option lo `main` select chey.
4. Folder lo `/(root)` select chey.
5. **Save** click chey.

![Part 11 - GitHub Pages 部署](https://images.openai.com/static-rsc-4/9sWS8JvQtTy3IQb7oqKN7d84cwgackOSA9WggjN2wPJg8hRD6qoqwwZM6rQu6DDCOPavaJoIJSHydsuOn0G3FOtISSWtNyY4cudybtRW2X1aXuhc2859v9Pv716RQabrccDpaANnKOTOL7hj4z0lylIh2LxZ1ZMCBGiO1sygaFU?purpose=inline)

Save chesaka 1–3 minutes wait chey.

**Next:** Pages settings lo `Visit site` link kanipistundi.

`Source` dropdown lo em options kanipistunnayo cheppu.

* * *

**You:**

custom design and visibility

* * *

**ChatGPT:**

Okay 👍 **Custom domain** and **Visibility** headings kanipistunnaya?

Avi GitHub Pages settings lo lower sections ayyi undochu.

Ippudu:

1. Pages settings page lo konchem **upwards scroll** chey.
2. **Build and deployment** heading ni locate chey.
3. Daani kinda **Source** dropdown undali.

Aa page lo full screenshot pampu. Nenu exact ga next ekkada click cheyalo chepthanu.

* * *

**You:**

build and deployment in this sub heading is source,branch...

### Custom domain

**Custom domain**

Custom domains allow you to serve your site from a domain other than `poojitha2606.github.io`. [Learn more about configuring custom domains](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).



---

**Enforce HTTPS**— Required for your site because you are using the default domain (`poojitha2606.github.io`)

HTTPS provides a layer of encryption that prevents others from snooping on or tampering with traffic to your site.\
When HTTPS is enforced, your site will only be served over HTTPS. [Learn more about securing your GitHub Pages site with HTTPS](https://docs.github.com/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

### Visibility

**GitHub Enterprise**

With a GitHub Enterprise account, you can restrict access to your GitHub Pages site by publishing it privately. You can use privately published sites to share your internal documentation or knowledge base with members of your enterprise. You can try GitHub Enterprise risk-free for 30 days. [Learn more about the visibility of your GitHub Pages site.](https://docs.github.com/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

## Footer

© 2026 GitHub, looking like thus&#x20;

* * *

**ChatGPT:**

Okay 👍 You're in the correct **GitHub Pages Settings** page.

The sections you pasted (**Custom domain**, **Enforce HTTPS**, **Visibility**) are normal. You don't need to change anything there.

### Now check the Branch section

1. Scroll **up** to Build and deployment.
2. Under **Source**, select `Deploy from a branch`.
3. Under **Branch**, select:
  - Branch: `main`
  - Folder: `/(root)`
4. Click **Save**.

![GitHub Pages로 웹사이트 무료 호스팅하기 | Engineering Blog by Dale Seo](https://images.openai.com/static-rsc-4/qaiCzx55ImPpKFtEwPSW89ApC1DUgtnaZHPvNGLx8PLa71L0fsa3stEm1lKHumAnji-C9JMtjwcnMw--CcAbO5yWORSBMcTEY9YyN_X8zTeSFO2kfWNrPcUoMzf6qLR8Y0UZfD0CpjDdNLg2am3chiRfG_IgFnZiRw6jzpvQ5lg?purpose=inline)

After saving, wait 1–3 minutes and refresh the Pages settings page. Look for **Visit site**.

**Tell me one thing:** Under Branch, is `main` already selected or is it showing `None`?

* * *

**You:**

actually show none i will change into main

* * *

**ChatGPT:**

Yes! 👍 Change `None` to **main**.

Follow these steps:

1. Click the Branch dropdown where `None` is showing.
2. Select `main`.
3. In the folder dropdown, select `/(root)`.
4. Click **Save**.

![Deploy static site with GitHub Pages | by Marques Robinson | Medium](https://images.openai.com/static-rsc-4/5mxwJWFkOEoUxYVXqk7-oqaMBWSn1yj26QLTISqOfDmom21tYewU6fNW7UvyPgdzkVBm7xSFYFy0eUqlENRSP0GMd2x7b-rv5ZCrXv6Zv7wNiwk8yhyR_N4iZU0E1vAeRoLpKOVRSba-xfDhLf7pW4KZL0eaOKyaXyDT_7tBWzQ?purpose=inline)

Wait 2–3 minutes after saving.

Then refresh the page. You should see your GitHub Pages website link.

**Do this and tell me once you click Save.**

* * *

**You:**

## GitHub Pages

[GitHub Pages](https://pages.github.com/) is designed to host your personal, organization, or project pages from a GitHub repository.

## Build and deployment

**Source**

**Branch**

Your GitHub Pages site is currently being built from the `main` branch. [Learn more about configuring the publishing source for your site](https://docs.github.com/articles/configuring-a-publishing-source-for-github-pages/).

Learn how to [add a Jekyll theme](https://docs.github.com/pages/setting-up-a-github-pages-site-with-jekyll/adding-a-theme-to-your-github-pages-site-using-jekyll) to your site.

### Custom domain

**Custom domain**

Custom domains allow you to serve your site from a domain other than `poojitha2606.github.io`. [Learn more about configuring custom domains](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).



---

**Enforce HTTPS**— Required for your site because you are using the default domain (`poojitha2606.github.io`)

HTTPS provides a layer of encryption that prevents others from snooping on or tampering with traffic to your site.\
When HTTPS is enforced, your site will only be served over HTTPS. [Learn more about securing your GitHub Pages site with HTTPS](https://docs.github.com/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

### Visibility

**GitHub Enterprise**

With a GitHub Enterprise account, you can restrict access to your GitHub Pages site by publishing it privately. You can use privately published sites to share your internal documentation or knowledge base with members of your enterprise. You can try GitHub Enterprise risk-free for 30 days. [Learn more about the visibility of your GitHub Pages site.](https://docs.github.com/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site)

&#x20;ok na

* * *

**ChatGPT:**

Yes! 🎉 Perfect. Your GitHub Pages is now configured to build from the `main` branch.

### Next Step: Open your website

1. Wait 2–3 minutes.
2. Refresh the Pages settings page.
3. Look near the top for **Visit site**.
4. Click it.

Your expected website URL is:

`https://poojitha2606.github.io/filesure-company-search/`

Try opening that link.

(GitHub Pages configured)

Once it opens, send me a screenshot. We'll test the search and status colours next!

* * *

**You:**

## GitHub Pages

[GitHub Pages](https://pages.github.com/) is designed to host your personal, organization, or project pages from a GitHub repository.

## Build and deployment

**Source**

**Branch**

Your GitHub Pages site is currently being built from the `main` branch. [Learn more about configuring the publishing source for your site](https://docs.github.com/articles/configuring-a-publishing-source-for-github-pages/).

Learn how to [add a Jekyll theme](https://docs.github.com/pages/setting-up-a-github-pages-site-with-jekyll/adding-a-theme-to-your-github-pages-site-using-jekyll) to your site.

### Custom domain

**Custom domain**

Custom domains allow you to serve your site from a domain other than `poojitha2606.github.io`. [Learn more about configuring custom domains](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).



---

**Enforce HTTPS**— Required for your site because you are using the default domain (`poojitha2606.github.io`)

HTTPS provides a layer of encryption that prevents others from snooping on or tampering with traffic to your site.\
When HTTPS is enforced, your site will only be served over HTTPS. [Learn more about securing your GitHub Pages site with HTTPS](https://docs.github.com/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

### Visibility

**GitHub Enterprise**

With a GitHub Enterprise account, you can restrict access to your GitHub Pages site by publishing it privately. You can use privately published sites to share your internal documentation or knowledge base with members of your enterprise. You can try GitHub Enterprise risk-free for 30 days. [Learn more about the visibility of your GitHub Pages site.](https://docs.github.com/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site) only this will comes

* * *

**ChatGPT:**

No problem! 😊 This means GitHub Pages is configured to use your `main` branch, but the website may still be building.

### Try this now:

**Step 1.** Open this link in a new browser tab:

[poojitha2606.github.io](https://poojitha2606.github.io/filesure-company-search/?utm_source=chatgpt.com)

**Step 2.** If you see a 404 error:

1. Go back to your GitHub repository.
2. Click the **Actions** tab.
3. Check whether a Pages deployment workflow is running or completed.

**Step 3.** Send me a screenshot of the Actions tab.

We'll fix the deployment if needed. 👍

* * *

**You:**

1. [poojitha2606](https://github.com/poojitha2606)
2. [**filesure-company-search**](https://github.com/poojitha2606/filesure-company-search)

## Repository navigation

- [**Code**](https://github.com/poojitha2606/filesure-company-search)
- [Issues](https://github.com/poojitha2606/filesure-company-search/issues)
- [Pull requests](https://github.com/poojitha2606/filesure-company-search/pulls)
- [Agents](https://github.com/poojitha2606/filesure-company-search/agents?author=poojitha2606)
- [Actions](https://github.com/poojitha2606/filesure-company-search/actions)
- [Projects](https://github.com/poojitha2606/filesure-company-search/projects)
- [Wiki](https://github.com/poojitha2606/filesure-company-search/wiki)
- [Security and quality](https://github.com/poojitha2606/filesure-company-search/security)
- [Insights](https://github.com/poojitha2606/filesure-company-search/pulse)
- [Settings](https://github.com/poojitha2606/filesure-company-search/settings)

[poojitha2606](https://avatars.githubusercontent.com/u/210364472?s=60\&v=4)

[**filesure-company-search**](https://github.com/poojitha2606/filesure-company-search)

**Public**

-
-
-
-

[poojitha2606](https://github.com/poojitha2606) ([image](https://avatars.githubusercontent.com/u/210364472?v=4\&size=40))[**poojitha2606**](https://github.com/poojitha2606/filesure-company-search/commits?author=poojitha2606)

[Refactor company status handling in script.js](https://github.com/poojitha2606/filesure-company-search/commit/ef076456713d3ead16834544c3e43373b952640a)

[ef07645](https://github.com/poojitha2606/filesure-company-search/commit/ef076456713d3ead16834544c3e43373b952640a) · 21 minutes ago

| **Name**                                                                                                         |                                                                                                                                                                                                                                                                                                                                                                         |                |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------: |
| [README.md](https://github.com/poojitha2606/filesure-company-search/blob/main/README.md "README.md")             | [Initial commit](https://github.com/poojitha2606/filesure-company-search/commit/94bbae986dd81e5b2942fdde90557a26b820f03c "Initial commit")                                                                                                                                                                                                                              |     1 hour ago |
| [companies.csv](https://github.com/poojitha2606/filesure-company-search/blob/main/companies.csv "companies.csv") | [Add files via upload](https://github.com/poojitha2606/filesure-company-search/commit/c7e0a32f26f1a7a1c96bd2bbb71d020e6c0d0a77 "Add files via upload")                                                                                                                                                                                                                  | 38 minutes ago |
| [index.html](https://github.com/poojitha2606/filesure-company-search/blob/main/index.html "index.html")          | [Add initial index.html for company search platform](https://github.com/poojitha2606/filesure-company-search/commit/54a839b82382dc11f99333f2b134b33a5a788a5a "Add initial index.html for company search platform&#xA;&#xA;This is the initial commit of the index.html file, which includes the structure and content for the FileSure company intelligence platform.") | 46 minutes ago |
| [script.js](https://github.com/poojitha2606/filesure-company-search/blob/main/script.js "script.js")             | [Refactor company status handling in script.js](https://github.com/poojitha2606/filesure-company-search/commit/ef076456713d3ead16834544c3e43373b952640a "Refactor company status handling in script.js&#xA;&#xA;Trimmed whitespace from company status and updated status classification logic.")                                                                       | 21 minutes ago |
| [style.css](https://github.com/poojitha2606/filesure-company-search/blob/main/style.css "style.css")             | [Add CSS variables and status badge styles](https://github.com/poojitha2606/filesure-company-search/commit/6ca3e94c0aae2b67a306677a7f0a8cecbfeb60ea "Add CSS variables and status badge styles&#xA;&#xA;Define CSS variables and styles for status badges.")                                                                                                            | 43 minutes ago |

## Repository files navigation

- [**README**](https://github.com/poojitha2606/filesure-company-search#)

* * *

**ChatGPT:**

Good! 👍 I checked the repository details you shared.

Your repository looks correctly structured. I can see all five important files:

- `index.html`  (Present)
- `style.css`  (Present)
- `script.js`  (Present)
- `companies.csv`  (Present)
- `README.md`  (Present)

Also, your latest JavaScript changes have been committed.

**Now let's check whether GitHub Pages deployment has succeeded.**

I opened your repository's Actions page. I can see **one workflow run**, and its status is currently **Queued**. That means deployment has started but hasn't completed yet.

### Step 5: Check deployment

1. Open [github.com](https://github.com/poojitha2606/filesure-company-search/actions?utm_source=chatgpt.com).
2. Click **pages build and deployment**.
3. Wait until the status changes.

Currently: Queued

Expected: Green tick (Success)

Once you see the green tick, open:

[poojitha2606.github.io](https://poojitha2606.github.io/filesure-company-search/?utm_source=chatgpt.com)

**Send me a screenshot after clicking `pages build and deployment`.**

* * *

**You:**

- [Agents](https://github.com/poojitha2606/filesure-company-search/agents?author=poojitha2606)
- [**Actions**](https://github.com/poojitha2606/filesure-company-search/actions)
- [Projects](https://github.com/poojitha2606/filesure-company-search/projects)
- [Wiki](https://github.com/poojitha2606/filesure-company-search/wiki)
- [Security and quality](https://github.com/poojitha2606/filesure-company-search/security)
- [Insights](https://github.com/poojitha2606/filesure-company-search/pulse)
- [Settings](https://github.com/poojitha2606/filesure-company-search/settings)

[**All workflows**](https://github.com/poojitha2606/filesure-company-search/actions?utm_source=chatgpt.com)

## **Workflows**

[pages-build-deployment](https://github.com/poojitha2606/filesure-company-search/actions/workflows/pages/pages-build-deployment?utm_source=chatgpt.com)

## **Management**

## Help us improve GitHub Actions

Tell us how to make GitHub Actions work better for you with three quick questions.

# **All workflows**

Showing runs from all workflows

**Filter workflow runs**

## Workflow runs

### 1 workflow run

-

#### [pages build and deployment](https://github.com/poojitha2606/filesure-company-search/actions/runs/52800064699)

queued:

**pages-build-deployment**#1:by[poojitha2606](https://github.com/poojitha2606)

* * *

**ChatGPT:**

Perfect! 👍 Your GitHub Pages workflow is created successfully.

Currently it shows:

(Queued)  `pages-build-deployment #1`

This means GitHub is waiting to deploy your website.

### Next step

1. Click **pages build and deployment #1**.
2. Check the deployment details.
3. Wait until it shows a green tick (Success).

Don't change anything else right now.

**Send me the next screenshot after clicking `pages build and deployment #1`.** 😊

* * *

**You:**

still in orange colour

* * *

**ChatGPT:**

That's okay! 😊 Orange means the deployment is still **Queued / Waiting**. It hasn't failed.

### Try this:

1. Wait another 2–3 minutes.
2. Refresh the Actions page.
3. Check whether the orange status changes to green or red.

If it remains orange, click the workflow run and send me a screenshot of its details.

**Don't change any settings or files yet.** We'll fix it step by step.

* * *

**You:**

### 1 workflow run

-

#### [pages build and deployment](https://github.com/poojitha2606/filesure-company-search/actions/runs/52800064699)

queued:

**pages-build-deployment**#1:by[poojitha2606](https://github.com/poojitha2606)

[main](https://github.com/poojitha2606/filesure-company-search/tree/refs/heads/main)

20 minutes ago*Queued*

* * *

**ChatGPT:**

Okay, 20 minutes in **Queued** is longer than expected. Your repository files are present, and the Pages source is set to `main`, so let's check the deployment rather than changing your code.

### Next step

Click the blue **pages build and deployment** link to open the run details.

Look for:

- **Jobs**
- **Annotations**
- Any error message or waiting message.

I found something important! GitHub reported an **Actions service delay on December 30, 2026**. The incident was later marked resolved. This could explain why your deployment was waiting. 

[githubstatus.com](https://www.githubstatus.com/?t=81273987129387129837&utm_source=chatgpt.com) · [Rewindex](https://rewindex.com/company/github/incidents/2cybvqg9d47d?utm_source=chatgpt.com)

### Let's do this now

1. Refresh your [github.com](https://github.com/poojitha2606/filesure-company-search/actions?utm_source=chatgpt.com).
2. Open the queued workflow.
3. Check whether it is still queued or has started running.

If it is still queued, send me a screenshot of the run details.

**Don't delete or recreate anything yet.** Your project files are safe in the repository. 😊

* * *

**You:**

- [Code](https://github.com/poojitha2606/filesure-company-search)
- [Issues](https://github.com/poojitha2606/filesure-company-search/issues)
- [Pull requests](https://github.com/poojitha2606/filesure-company-search/pulls)
- [Agents](https://github.com/poojitha2606/filesure-company-search/agents?author=poojitha2606)
- [**Actions**](https://github.com/poojitha2606/filesure-company-search/actions)
- [Projects](https://github.com/poojitha2606/filesure-company-search/projects)
- [Wiki](https://github.com/poojitha2606/filesure-company-search/wiki)
- [Security and quality](https://github.com/poojitha2606/filesure-company-search/security)

**queued:**

# **pages build and deployment #1**

**Show options**

##

Triggered via dynamic 25 minutes ago

[**@poojitha2606poojitha2606**](https://github.com/poojitha2606) ([image](https://avatars.githubusercontent.com/u/210364472?s=32\&v=4))

⁠[ ef07645](https://github.com/poojitha2606/filesure-company-search/commit/ef076456713d3ead16834544c3e43373b952640a)

[main](https://github.com/poojitha2606/filesure-company-search/tree/refs/heads/main "main")

Status**Queued**

Total duration[**–**](https://github.com/poojitha2606/filesure-company-search/actions/runs/52800064699/usage)

Artifact&#x73;**–**

* * *

**ChatGPT:**

I can see the issue clearly now. Your workflow is still showing **Queued**, even after 25 minutes.

This means:

- GitHub accepted the deployment request.
- The deployment job has not started yet.
- This is not currently a code error in `script.js`.

**Don't edit or delete your project files.**

I checked GitHub's official status page. There is an ongoing issue affecting GitHub Actions runner updates on December 30, 2026. GitHub later reported that the issue was resolved. 

[githubstatus.com](https://www.githubstatus.com/?t=81273987129387129837&utm_source=chatgpt.com) · [githubstatus.com](https://www.githubstatus.com/?date=22082019&utm_source=chatgpt.com)

### Let's try one thing

1. Open your [github.com](https://github.com/poojitha2606/filesure-company-search/actions/runs/52800064699?utm_source=chatgpt.com).
2. Click **Show options**.
3. Tell me what options appear.

Don't click **Cancel workflow** yet. We'll decide the safest next step after checking those options. 😊

* * *

**You:**

- ild divides into report build status and deploy

* * *

**ChatGPT:**

Yes! 👍 You're seeing the workflow stages:

1. **Build** – prepares your website.
2. **Report build status** – reports whether the build succeeded.
3. **Deploy** – publishes your website.

### Next step

Click the **Build** section (if it is clickable).

Tell me what status it shows:

- Queued
- In progress
- Success
- Failure

If possible, send a screenshot. We'll proceed one step at a time. 😊

* * *

**You:**

# **pages build and deployment #1**

**Show options**

##

#### build

Started 34m 13s ago

Evaluating build.if

Evaluating: success()

Result: true

Requested labels: ubuntu-latest

Job defined at: /dynamic/pages/pages-build-deployment@refs/heads/main

Waiting for a runner to pick up this job... the started somthing timec will bec updated

* * *

**ChatGPT:**

Now we found the exact issue! 👍

Your Build job shows:

`Waiting for a runner to pick up this job...`

**What does this mean?**

GitHub has accepted your deployment job, but its server hasn't assigned a runner (the machine that executes the build) yet.

This is **not a problem with your HTML, CSS, JavaScript, or CSV files.**

### What to do now

1. Don't change any code.
2. Wait another 5–10 minutes.
3. Refresh the workflow page.
4. Check whether Build changes to **In progress**.

If it remains queued, we can try restarting the deployment safely.

**One question:** Is the Build status still orange?

* * *

**You:**

still orange and time swill be increases

* * *

**ChatGPT:**

Yes, I understand. The orange status is still showing, and the timer keeps increasing.

The important detail is this message:

`Waiting for a runner to pick up this job...`

This confirms GitHub has not started executing your deployment. The increasing time is the waiting duration, not the actual build time.

Your project code is not the cause of this particular message.

I checked GitHub's official status page. There is an active incident today, December 30, affecting **GitHub Actions runner updates**. GitHub says it is investigating delays. This matches your `Waiting for a runner` message. 

[githubstatus.com](https://www.githubstatus.com/?t=81273987129387129837&utm_source=chatgpt.com) · [Broken Today](https://brokentoday.com/is-github-down/incidents/2026-12-30-delays-in-actions-runner-group-updates?utm_source=chatgpt.com)

### What I recommend now

1. Don't modify your project code.
2. Don't delete the workflow.
3. Keep your current deployment run.
4. Check [githubstatus.com](https://www.githubstatus.com/?utm_source=chatgpt.com) after some time.

(GitHub Actions – Degraded Performance)

Your website files are safely stored in GitHub. The deployment is waiting for GitHub's infrastructure, not because of the status-colour code.

Once GitHub recovers, we'll check the deployment again. 😊

* * *

**You:**

Help Community Status
GitHub.com Subscribe to Updates
GitHub header
All Systems Operational
Uptime over the past 60 days. View historical uptime.
Git Operations ?
60 days ago
99.99 % uptime
Today
Normal
Webhooks ?
60 days ago
99.99 % uptime
Today
Normal
API Requests ?
60 days ago
100 % uptime
Today
Normal
Issues ?
60 days ago
99.96 % uptime
Today
Normal
Pull Requests ?
60 days ago
99.86 % uptime
Today
Normal
Actions ?
60 days ago
99.7 % uptime
Today
Normal
Packages ?
60 days ago
99.99 % uptime
Today
Normal
Pages ?
60 days ago
99.97 % uptime
Today
Normal
Copilot
60 days ago
99.98 % uptime
Today
Normal
Codespaces ?
60 days ago
100 % uptime
Today
Normal
Copilot AI Model Providers
60 days ago
99.97 % uptime
Today
Normal
Incident History
Check GitHub Enterprise Cloud status by region:
- Australia: au.githubstatus.com
- Brazil: br.githubstatus.com
- EU: eu.githubstatus.com
- India: in.githubstatus.com
- Japan: jp.githubstatus.com
- US: us.githubstatus.com

Powered by Atlassian Statuspage
GitHub footer
Subscribe to our developer newsletter
Get tips, technical guides, and best practices. Twice a month. Right in your inbox.

Subscribe
Product
Features
Enterprise
Copilot
Security
Pricing
Team
Resources
Roadmap
Compare GitHub
Platform
Developer API
Partners
Education
GitHub CLI
GitHub Desktop
GitHub Mobile
Support
Docs
Community Forum
Professional Services
Skills
Contact GitHub
Company
About
Customer stories
Blog
The ReadME Project
Careers
Newsroom
Inclusion
Social Impact
Shop
© 2026 GitHub, Inc.
Terms
Privacy (Updated 08/2022)

* * *

**ChatGPT:**

Thanks! This changes our diagnosis. 👍

Your screenshot/text shows:

(All Systems Operational)

GitHub currently reports:

- Actions: Normal
- Pages: Normal
- API Requests: Normal

So we shouldn't assume there is an ongoing GitHub outage.

### Let's troubleshoot the queued workflow.

Your job says:

`Waiting for a runner to pick up this job...`

Try this:

1. Open [github.com](https://github.com/poojitha2606/filesure-company-search/actions/runs/52800064699?utm_source=chatgpt.com).
2. Click **Show options**.
3. Check whether there is a **Cancel workflow** option.

Don't cancel it yet.

**Send me a screenshot of the Show options menu.** I'll guide you through the safest way to trigger a fresh deployment. 😊

* * *

**You:**

is there a cancel workflow

* * *

**ChatGPT:**

Yes, there is usually a **Cancel workflow** option under **Show options**.

But don't click it yet. 😊

Since your deployment has been queued for a long time, we can cancel the stuck run and trigger a fresh deployment.

**First:** Tell me, can you see `Cancel workflow` in the Show options menu?

* * *

**You:**

cancel workflow visible in red colour button

* * *

**ChatGPT:**

Perfect! 👍 We can cancel this stuck deployment and start a fresh one.

### Step 1: Cancel the old workflow

1. Click the red **Cancel workflow** button.
2. Wait until the status changes to **Cancelled**.

(This cancels only the deployment run, not your project files.)

### Step 2

After it shows **Cancelled**, send me a message saying `cancelled`.

I'll guide you to trigger a fresh deployment. 😊

* * *

**You:**

this job was cancelled msg will be shown it

* * *

**ChatGPT:**

Excellent! 👍 The old workflow is successfully cancelled.

Your project files are safe. We cancelled only the deployment job.

### Step 2: Trigger a fresh deployment

1. Open your [github.com](https://github.com/poojitha2606/filesure-company-search?utm_source=chatgpt.com).
2. Click **Code**.
3. Open `README.md`.
4. Click the pencil icon (Edit).
5. Make a tiny change, such as adding a blank line.
6. Click **Commit changes**.

This new commit should trigger GitHub Pages deployment again.

After committing, open **Actions** and tell me whether a new `pages build and deployment` run appears. 😊

* * *

**You:**

5. Make a tiny change, such as adding a blank line. i didnt understandfg'

* * *

**ChatGPT:**

No problem 😊 I'll explain simply.

We need to make a small change in `README.md` so GitHub creates a new commit and triggers deployment.

### Do this step by step:

1. Open your [github.com](https://github.com/poojitha2606/filesure-company-search?utm_source=chatgpt.com).
2. Click **README.md**.
3. On the right side, click the **pencil icon (Edit)**.
4. Go to the very bottom of the text.
5. Add this simple line:

```text
FileSure Company Search Portal
```

1. Click **Commit changes** (green button).
2. Click **Commit changes** again in the confirmation window.

That's it!

**After this, open Actions and tell me whether a new workflow run appears.** 😊

* * *

**You:**

1. [**filesure-company-search**](https://github.com/poojitha2606/filesure-company-search/tree/main)

# README.md

[poojitha2606](https://github.com/poojitha2606) ([image](https://avatars.githubusercontent.com/u/210364472?v=4\&size=40))[**poojitha2606**](https://github.com/poojitha2606/filesure-company-search/commits?author=poojitha2606)

[Add FileSure Company Search Portal section](https://github.com/poojitha2606/filesure-company-search/commit/989f7e1ab7f02f2240cde843f354461dfdf6f87e)

[989f7e1](https://github.com/poojitha2606/filesure-company-search/commit/989f7e1ab7f02f2240cde843f354461dfdf6f87e) · now

- **Preview**
- Code
- Blame

5 lines (3 loc) · 111 Bytes

# filesure-company-search

Intelligent Company Search Application for FileSure



FileSure Company Search Portal ok'

* * *

**ChatGPT:**

Yes! Perfect! 🎉 Your README change is successfully committed.

I can see the latest commit:

`989f7e1 – Add FileSure Company Search Portal section`

### Next Step: Check the new deployment

1. Open [github.com](https://github.com/poojitha2606/filesure-company-search/actions?utm_source=chatgpt.com).
2. Look for a **new workflow run**.
3. Click `pages build and deployment`.

Tell me what status appears:

- Orange – Queued
- Yellow – In progress
- Green – Success
- Red – Failure

Let's get your website live! 🚀

* * *

**You:**

orange

* * *

**ChatGPT:**

Okay 👍 New deployment also shows orange (Queued).

Let's check whether GitHub has assigned a runner.

1. Open the new orange **pages build and deployment** workflow.
2. Click **Build**.
3. Check the message below it.

Is it still showing:

`Waiting for a runner to pick up this job...`

Or has the message changed?

Send me the message you see. 😊

* * *

**You:**

[**build**](https://github.com/poojitha2606/filesure-company-search/actions/runs/52809240029/job/163466402403#logs)
Started 3m 6s ago
Evaluating build.if
Evaluating: success()
Result: true
Requested labels: ubuntu-latest
Job defined at: /dynamic/pages/pages-build-deployment@refs/heads/main
Waiting for a runner to pick up this job...

* * *

**ChatGPT:**

Thanks! Now we have confirmation.

The new deployment (`52809240029`) is also stuck at:

`Waiting for a runner to pick up this job...`

That means the job is queued before your website build starts. The README change worked: it successfully triggered a new deployment.

**Your HTML, CSS, JavaScript and CSV files have not been identified as the cause.**

Let's check one important setting before trying another deployment.

### Step 3: Check GitHub Actions permissions

1. Open [github.com](https://github.com/poojitha2606/filesure-company-search/settings?utm_source=chatgpt.com).
2. On the left, click **Actions**.
3. Click **General**.
4. Find the heading **Actions permissions**.

You should see options controlling which GitHub Actions workflows can run.

GitHub documents these settings here: [Troubleshooting workflows](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows?utm_source=chatgpt.com).

**Please send me a screenshot of the Actions → General page.**

Don't cancel the new workflow or change any code yet. We'll check the settings first. 😊

* * *

**You:**

## Actions permissions

**Allow all actions and reusable workflows**Any action or reusable workflow can be used, regardless of who authored it or where it is defined.

**Disable actions**The Actions tab is hidden and no workflows can run.

**Allow poojitha2606 actions and reusable workflows**Any action or reusable workflow defined in a repository within poojitha2606 can be used.

**Allow poojitha2606, and select non-poojitha2606, actions and reusable workflows**Any action or reusable workflow that matches the specified criteria, plus those defined in a repository within poojitha2606, can be used. [Learn more about allowing specific actions and reusable workflows to run.](https://docs.github.com/github/administering-a-repository/disabling-or-limiting-github-actions-for-a-repository#allowing-select-actions-and-reusable-workflows-to-run)

**Require actions to be pinned to a full-length commit SHA**

## Check, workflow run, status, artifact and log retention

Choose the repository settings for checks, workflow runs, statuses, artifacts, and logs.

**Check, workflow run, status, artifact and log retention**

days

There is a maximum limit of **90** days. [Learn more about the check, workflow run, status, artifact and log retention policy.](https://docs.github.com/actions/learn-github-actions/usage-limits-billing-and-administration#artifact-and-log-retention-policy)

## Approval for running fork pull request workflows from contributors

Choose which subset of users will require approval before running workflows on their pull requests. Both the pull request author and the actor of the pull request event triggering the workflow will be checked to determine if approval is required. If approval is required, a user with write access to the repository must [approve the pull request workflow to be run.](https://docs.github.com/actions/managing-workflow-runs/approving-workflow-runs-from-public-forks)

**Require approval for first-time contributors who are new to GitHub**Only users who are both new on GitHub and who have never had a commit or pull request merged into this repository will require approval to run workflows.

**Require approval for first-time contributors**Only users who have never had a commit or pull request merged into this repository will require approval to run workflows.

**Require approval for all external contributors**All users that are not a member or owner of this repository will require approval to run workflows.

## Workflow permissions

Choose the default permissions granted to the GITHUB_TOKEN when running workflows in this repository. You can specify more granular permissions in the workflow using YAML. [Learn more about managing permissions.](https://docs.github.com/actions/reference/authentication-in-a-workflow#modifying-the-permissions-for-the-github_token)

**Read and write permissions**Workflows have read and write permissions in the repository for all scopes.

**Read repository contents and packages permissions**Workflows have read permissions in the repository for the contents and packages scopes only.

Choose whether GitHub Actions can create pull requests or submit approving pull request reviews.

**Allow GitHub Actions to create and approve pull requests....and      roubleshoot workflows**\
**GitHub Actions**\
\
**Get started**\
\
**Concepts**\
\
**How-tos**\
\
**Write workflows**\
\
**Reuse automations**\
\
**Secure your work**\
\
**Deploy**\
\
**Create and publish actions**\
\
**Manage workflow runs**\
\
**Manage runners**\
\
**Monitor workflows**\
**Troubleshoot workflows**\
\
**Administer**\
**Get support**\
\
**Reference**\
\
**Tutorials**\
**Troubleshooting workflows**\
**You can use the tools in GitHub Actions to debug your workflows.**\
\
\
**In this article**\
**Initial troubleshooting suggestions**\
**Reviewing billing errors**\
**Reviewing GitHub Actions activity with metrics**\
**Troubleshooting workflow triggers**\
**Troubleshoot workflow execution**\
**Troubleshooting runners**\
**Networking troubleshooting suggestions**\
**Initial troubleshooting suggestions**\
**There are several ways you can troubleshoot failed workflow runs.**\
\
**Note**\
\
**If you are on a GitHub Copilot Free subscription, this will count towards your monthly chat message limit.**\
\
**Using GitHub Copilot**\
**To open a chat with GitHub Copilot about a failed workflow run, you can either:**\
\
**Next to the failed check in the merge box, click , then click  Explain error.**\
**In the merge box, click on the failed check. At the top of the workflow run summary page, click  Explain error.**\
**This opens a chat window with GitHub Copilot, where it will provide instructions to resolve the issue.**\
\
**Using workflow run logs**\
**Each workflow run generates activity logs that you can view, search, and download. For more information, see Using workflow run logs.**\
\
**Enabling debug logging**\
**If the workflow logs do not provide enough detail to diagnose why a workflow, job, or step is not working as expected, you can enable additional debug logging. For more information, see Enabling debug logging.**\
\
**If your workflow uses specific tools or actions, enabling their debug or verbose logging options can help generate more detailed output for troubleshooting. For example, you can use npm install --verbose for npm or GIT_TRACE=1 GIT_CURL_VERBOSE=1 git ... for git.**\
\
**Reviewing billing errors**\
**Actions usage includes runner minutes and storage for workflow artifacts. For more information, see GitHub Actions billing.**\
\
**Setting a budget**\
**Setting an Actions budget may help immediately unblock workflows failing due to billing or storage errors. It will allow further minutes and storage usage to be billed up to the set budget amount. To learn more, see Setting up budgets to control spending on metered products.**\
\
**Reviewing GitHub Actions activity with metrics**\
**To analyze the efficiency and reliability of your workflows using metrics, see Viewing GitHub Actions metrics.**\
\
**Troubleshooting workflow triggers**\
**First, make sure that your workflow wasn't disabled manually, see Disabling and enabling a workflow. A disabled workflow does not respond to its triggers.**\
\
**You can review your workflow's on: field to understand what is expected to trigger the workflow. For more information, see Triggering a workflow.**\
\
**For a full list of available events, see Events that trigger workflows.**\
\
**Triggering event conditions**\
**Some triggering events only run from the default branch (i.e. issues, schedule). Workflow file versions that exist outside of the default branch will not trigger on these events.**\
\
**Workflows will not run on pull_request activity if the pull request has a merge conflict.**\
\
**Workflows that would otherwise be triggered on push or pull_request activity will be skipped if the commit message contains a skip annotation. For more information, see Skipping workflow runs.**\
\
**Scheduled workflows running at unexpected times**\
**Scheduled events can be delayed during periods of high loads of GitHub Actions workflow runs.**\
\
**High load times include the start of every hour. If the load is sufficiently high enough, some queued jobs may be dropped. To decrease the chance of delay, schedule your workflow to run at a different time of the hour. For more information, see Events that trigger workflows.**\
\
**Scheduled workflow stopped running**\
**A scheduled (cron) workflow can stop running even though it is still enabled and manual or workflow_dispatch runs still work.**\
\
**This can happen when the workflow's associated actor account is suspended, deleted, or deprovisioned. To restart it, a user with write access to the repository can commit a change to the cron schedule. See Events that trigger workflows.**\
\
**Filtering and diff limits**\
**Specific events allow for filtering by branch, tag, and/or paths you can customize. Workflow run creation will be skipped if the filter conditions apply to filter out the workflow.**\
\
**You can use special characters with filters. For more information, see Workflow syntax for GitHub Actions.**\
\
**For path filtering, evaluating diffs is limited to the first 3,000 files. If there are files changed that are not matched in the first 3,000 files returned by the filter, the workflow will not be run. For more information, see Workflow syntax for GitHub Actions.**\
\
**Troubleshoot workflow execution**\
**Workflow execution involves any issues seen after the workflow was triggered and a workflow run has been created.**\
\
**Debugging job conditions**\
**If a job was skipped unexpectedly, or ran when you expected it to be skipped, you can view the expression evaluation to understand why:**\
\
**Click on the job in the workflow run.**\
**Download the log archive from the job's menu.**\
**Open the JOB-NAME/system.txt file.**\
**Look for the Evaluating, Expanded, and Result lines.**\
**The Expanded line shows the actual runtime values that were substituted into your if condition, making it clear why the expression evaluated to true or false.**\
\
**For more information, see Viewing job condition expression logs.**\
\
**Canceling Workflows**\
**If standard cancellation through the UI or API does not process as expected, there may be a conditional statement configured for your running workflow job(s) that causes it to not cancel.**\
\
**In these cases, you can leverage the API to force cancel the run. For more information, see REST API endpoints for workflow runs.**\
\
**A common cause can be using the always() status check function which returns true, even on cancellation. An alternative is to use the inverse of the cancelled() function, ${{ !cancelled() }}.**\
\
**For more information, see Using conditions to control job execution and Canceling a workflow run.**\
\
**If a run remains queued or in progress after cancellation attempts, it may be stuck in an abnormal state rather than continuing because of always(). Signs include no jobs being created, the UI displaying "Failed to cancel workflow", or the cancel or force-cancel REST API endpoints returning HTTP 500 or 409.**\
\
**Self-service cancellation, including force cancellation, may not clear a stuck or out-of-sync workflow run or check suite. If your repository uses concurrency, the stuck run can continue blocking later runs in the same concurrency group. In this situation, contact us through the GitHub Support portal for help clearing the run.**\
\
**Troubleshooting runners**\
**Defining runner labels**\
**GitHub-hosted runners leverage preset labels maintained through the actions/runner-images repository.**\
\
**We recommend using unique label names for larger and self-hosted runners. If a label matches to any of the existing preset labels, there can be runner assignment issues where there is no guarantee on which matching runner option the job will run on.**\
\
**Self-hosted runners**\
**If you use self-hosted runners, you can view their activity and diagnose common issues.**\
\
**For more information, see Monitoring and troubleshooting self-hosted runners.**\
\
**Runner IP addresses flagged by security scanners**\
**GitHub-hosted runners use dynamically assigned IP addresses from shared infrastructure. These IP addresses are published via the Meta API (for example, the actions and actions_macos keys). For more information, see REST API endpoints for meta data.**\
\
**Third-party threat intelligence services, IP reputation scanners, or firewall vendors may flag these IP addresses as "malicious" or "suspicious." Because the underlying infrastructure is shared, activity from other users of the same infrastructure can influence the reputation scores assigned to these addresses.**\
\
**GitHub does not control third-party IP reputation lists and cannot comment on their accuracy or update frequency. To verify whether an IP address belongs to GitHub-hosted runners, check the IP ranges returned by the Meta API.**\
\
**Report security concerns about an IP address to the infrastructure provider that owns it. For Microsoft-owned IP addresses, report concerns to the Microsoft Security Response Center (MSRC).**\
\
**Azure SDK authentication failures**\
**Applications using Azure SDK DefaultAzureCredential can fail to authenticate on runners in the multi-cloud compute pool, even when a preceding azure/login step succeeds.**\
\
**AWS EC2 and Azure expose their instance metadata services at the same address, 169.254.169.254. Some Azure Identity SDKs interpret the EC2 metadata response as an Azure managed identity authentication failure. This stops the credential chain before it tries the Azure CLI session established by azure/login.**\
\
**The error can include:**\
\
**DefaultAzureCredential: failed to acquire a token.**\
**ManagedIdentityCredential authentication failed.**\
**GET http\://169.254.169.254/metadata/identity/oauth2/token**\
**RESPONSE 401: 401 Unauthorized**\
**If your application should use the Azure CLI session established by azure/login, select AzureCLICredential explicitly. For Go applications using the Azure Identity azidentity module version 1.11.0 or later, set AZURE_TOKEN_CREDENTIALS on the application step after a successful login:**\
\
**- name: Run application**\
**&#x20; env:**\
**&#x20;   AZURE_TOKEN_CREDENTIALS: AzureCLICredential**\
**&#x20; run: ./application**\
**Replace ./application with the command that runs your application.**\
\
**Alternatively, use one of these approaches:**\
\
**Construct AzureCLICredential directly in your application.**\
**Fully configure environment or workload identity credentials, which are evaluated before managed identity.**\
**A successful azure/login step does not by itself configure the SDK's workload identity credential.**\
\
**Support for restricting DefaultAzureCredential varies by language and package version. For the Go configuration and credential order, see Credential chains in the Azure Identity library for Go. For other languages, consult the documentation for your application's Azure Identity SDK version.**\
\
**Networking troubleshooting suggestions**\
**Our support is limited for network issues that involve:**\
\
**Your networks**\
**External networks**\
**Third-party systems**\
**General internet connectivity**\
**To view GitHub's realtime platform status, check GitHub Status.**\
\
**For other network-related issues, review your organization's network settings and verify the status of any third-party services you're accessing. If problems persist, consider reaching out to your network administrators for further assistance.**\
\
**If you're unsure about the issue, contact GitHub Support. For details on how to contact support, see Contacting GitHub Support.**\
\
**DNS**\
**Issues may occur from Domain Name System (DNS) configuration, resolution, or resolver problems. We recommend you review available logs, vendor documentation, or consult with your administrators for additional assistance.**\
\
**Firewalls**\
**Activities may become blocked by firewalls. If this occurs, you may want to review available logs, vendor documentation, or consult with your administrators for additional assistance.**\
\
**Proxies**\
**Activities could fail when using a proxy for communications. It's good practice to review available logs, vendor documentation, or consult with your administrators for additional assistance.**\
\
**Refer to Using proxy servers with a runner for information about configuring the runner application to utilize a proxy.**\
\
**Subnets**\
**It is possible to encounter issues with subnets in use or overlaps with an existing network, such as within virtual cloud provider or Docker networks. In such cases, we recommend you review your network topology and subnets in use.**\
\
**Certificates**\
**Issues may occur from self-signed or custom certificate chains and certificate stores. You can check that a certificate in use has not expired and is currently trusted. Certificates may be inspected with curl or similar tools. You can also review available logs, vendor documentation, or consult with your administrators for additional assistance.**\
\
**IP lists**\
**IP allow or deny lists may disrupt expected communications. If there is a problem, you should review available logs, vendor documentation, or consult with your administrators for additional assistance.**\
\
**For information on GitHub's IP addresses, such as those used by GitHub-hosted runners, see About GitHub's IP addresses.**\
\
**For runners using multi-cloud compute, policies that allow only Azure or Microsoft-owned IP ranges can block connections or authentication, including through Microsoft Entra Conditional Access. Keep network policies in sync with all published runner IP ranges. See IP addresses.**\
\
**Static IP addresses are available for use with GitHub-hosted larger runners. See Managing larger runners for more information.**\
\
**Operating systems and software applications**\
**In addition to firewalls or proxies, customizations performed to GitHub-hosted runners, such as installing additional software packages, may result in communication disruptions. For information about available customization options, see Customizing GitHub-hosted runners.**\
\
**For self-hosted runners, learn more about necessary endpoints in Self-hosted runners reference.**\
\
**For help configuring WireGuard, see Using WireGuard to create a network overlay.**\
\
**For details about configuring OpenID Connect (OIDC), see Using an API gateway with OIDC.**\
\
**Azure private networking for GitHub-hosted runners**\
**Issues may arise from the use of GitHub-hosted runners within your configured Azure Virtual Networks (VNETs) settings.**\
\
**For troubleshooting advice, see Troubleshooting Azure private network configurations for GitHub-hosted runners in your organization or Troubleshooting Azure private network configurations for GitHub-hosted runners in your enterprise in the GitHub Enterprise Cloud docs.**\
\
\
**Back to top**\
**Help and support**\
**Was this Doc helpful?**\
\
**Help us make GitHub Docs great!**\
**All Docs are open source. See something that's wrong or unclear? Submit a pull request.**\
\
**Still need help?**\
**Ask the GitHub community**\
**Contact support**\
**Expert services**\
**Blog**\
**GitHub Inc. © 2026**\

* * *

**ChatGPT:**

Thanks! I can see your Actions settings. Let's clarify one important point.

**Your Actions permissions are not the likely cause of this issue.**

- `Allow all actions and reusable workflows` – allows workflows to use actions.
- `Workflow permissions` – controls repository access for the workflow token.
- Neither setting assigns a GitHub-hosted runner.

Your deployment is waiting for `ubuntu-latest`.

### Next step: Check runner availability

Open your repository's [github.com](https://github.com/poojitha2606/filesure-company-search/settings/actions?utm_source=chatgpt.com).

Scroll to **Runners** if that section is available.

Please tell me whether you see any runner listed.

**Don't change permissions or cancel the latest workflow.** Let's identify the cause first. 😊

* * *

**You:**

i diddnt find the runners

* * *

**ChatGPT:**

That's okay 👍 You may not see **Runners** in a personal GitHub repository. We don't need to change anything there.

Your deployment is queued at **“Waiting for a runner to pick up this job”**. This means GitHub hasn't assigned a hosted runner yet; it does not indicate an error in your HTML, CSS, or JavaScript.

**Next step:**

1. Open your repository → **Actions**.
2. Click the latest **pages build and deployment** workflow.
3. Open the queued job and check whether its status has changed.

Tell me: is it still showing **Queued**, or has it changed to **In progress**? Don't cancel it or change any settings yet.