# Pan-African and global job boards that reach Tanzania, and Google for Jobs

Research notes, 2026-12-02. Web research only. Every fact carries its URL; "not found" means the
source could not be reached or did not say. Several sites block automated fetching (403 or a
Cloudflare "Just a moment" page); where a figure comes only from a search-result snippet, that
is marked "(snippet)". Three planned lookups were not completed because the session's web search
budget ran out: Adzuna's country list, Indeed's employer-country eligibility rules, and the history
of Google's job search launch in Africa. These are listed under "Not verified" at the end.

Role: Sales Engineer, building materials, 5 years' experience, based in Dar es Salaam, in-office.

## 1. Board by board

### Fuzu (fuzu.com) - WORTH IT, the one pan-African board that names Tanzania
- Markets: "Kenya, Uganda, Tanzania, and Nigeria"; Tanzania appears as "Jobs and career
  opportunities in Tanzania" and "Hiring local talent in Kenya, Uganda, Tanzania, and Nigeria".
  Source: https://www.fuzu.com/llms.txt
- Employer pricing (snippet; the employer pages return 403 to fetch tools): Starter "60 USD per
  job post", Pro "from 300 USD per month"; Starter includes "a single job posting with automated
  sourcing, ranking, ATS tools, and Google Jobs integration".
  Sources: https://www.fuzu.com/employers , https://www.fuzu.com/employers/starter
- Kenya pricing is in KES (13,000 and 30,000 KES per post); not Tanzania prices.
  Source: https://www.fuzu.com/kenya/employers/starter
- A Tanzania-specific price list: not found (https://www.fuzu.com/tanzania/employers returns 403).
- Live Tanzanian use: GIZ Tanzania routes applications through Fuzu (Dar es Salaam duty station,
  closing 07.02.2026). Source: https://www.giz.de/sites/default/files/media/els-document/2026-01/vacancy-announcement-advisor-access-finance.pdf
- Volume caveat: Fuzu's Dar es Salaam page showed "2 jobs found" in the indexed snapshot
  (snippet). Source: https://www.fuzu.com/job/dar-es-salaam

### Indeed - NO Tanzania site
- `tz.indeed.com` does not resolve (DNS failure, checked 2026-12-02 by curl).
- Indeed's own worldwide list has four African sites: Egypt (eg.indeed.com), Morocco
  (ma.indeed.com), Nigeria (ng.indeed.com), South Africa (za.indeed.com). Tanzania is absent
  (the list runs Taiwan -> Thailand). Source: https://za.indeed.com/worldwide
- Free posting terms (US help article): "You can post 3 free jobs per month directly on Indeed
  (Hosted Jobs)"; "it will be most visible to job seekers for the first two or three days after
  posting"; "Free job post limits, durations, affected markets and feature availability may vary".
  Source: https://www.indeed.com/hire/resources/howtohub/how-to-post-a-job-on-indeed
- Whether a Tanzanian employer can open an account and post a Dar es Salaam job on another
  country site: not found (search budget exhausted before this could be checked).

### Glassdoor - no separate posting; it is Indeed
- "If you want to post a job on Glassdoor, you will be routed to Indeed to complete the posting."
  "Jobs you post on Indeed automatically appear on Glassdoor." "Organic jobs are postings shared
  across Indeed and Glassdoor without any sponsorship."
  Source: https://www.indeed.com/hire/resources/howtohub/how-employers-use-glassdoor-and-indeed
- Glassdoor's own post-job page says the same (snippet: "Jobs you pay to post on Indeed will also
  appear on Glassdoor"). Source: https://www.glassdoor.com/post-job/
- Conclusion: Glassdoor adds nothing in Tanzania beyond whatever Indeed gives.

### Jooble - NO Tanzania site
- `tz.jooble.org` and `jooble.co.tz` do not resolve (curl, 2026-12-02).
- Footer: "Job search in 66 countries"; African sites are Nigeria, South Africa, Egypt, Morocco
  only. Source: https://jooble.org/
- Employer intake: "Connect your jobs via ATS, XML feed, or directly from your career site";
  both offers on the page are paid promotion; no free listing mentioned.
  Source: https://jooble.org/partner/advertise

### Careerjet Tanzania (careerjet.co.tz) - EXISTS, aggregator, content not readable
- `careerjet.co.tz` 301s to `https://www.careerjet.co.tz/`, which answers 200 with
  `<title>Careerjet</title>` (curl, 2026-12-02). Both the fetch tool and curl receive an
  "unusual traffic" verification page, so job counts and employer terms: not found.
  Source: https://www.careerjet.co.tz/
- How Careerjet gets jobs (third-party descriptions, not Careerjet's own text): it "indexes
  millions of postings from thousands of job boards and company career pages across 90+
  countries" (https://apify.com/axlymxp/careerjet-job-scraper); listings are "scanned daily,
  and the jobs found are added to the job index" (https://www.manatal.com/integrations/careerjet-organic);
  ATS push is also offered ("Post your jobs directly to Careerjet with a click",
  https://www.crelate.com/integrations/partner/careerjet). Careerjet's partner page shows menu
  items "List your jobs", "Post a job", "ATS Integrations", "Job Data API", "Job posting
  packages", "Job posting subscriptions", with no prices.
  Source: https://www.careerjet.com/partners/
- Practical reading: a careers page on sahihicc.com with clean HTML and JobPosting markup is the
  kind of page Careerjet's crawler picks up; whether it will crawl this specific site: not verifiable.

### MyJobMag - NO Tanzania site
- `www.myjobmag.co.tz` and `tanzania.myjobmag.com` do not resolve (curl, 2026-12-02).
- MyJobMag's country selector: Nigeria (myjobmag.com), Ghana (myjobmagghana.com), Kenya
  (myjobmag.co.ke), South Africa (myjobmag.co.za), UK (myjobmag.co.uk). Tanzania not listed.
  Source: https://www.myjobmag.com/

### Jobberman - Nigeria and Ghana only
- jobberman.com title: "Find the Right Job Vacancies in Nigeria | Jobberman"; no country
  selector; Tanzania not mentioned. Source: https://www.jobberman.com/
- Ghana arm: jobberman.com.gh, "launched operations in Ghana in 2012".
  Sources: https://jobberman.com.gh/contact-us , https://en.wikipedia.org/wiki/Jobberman
- Parent: The African Talent Company (TATC) lists "Jobberman Nigeria, BrighterMonday Kenya,
  Jobberman Ghana, and BrighterMonday Uganda". Tanzania is not on the list.
  Source: https://www.tatcafrica.com/

### BrighterMonday Tanzania - GONE
- `https://www.brightermonday.co.tz/` returns 301 to `https://www.tatcafrica.com/` (curl,
  2026-12-02), and TATC's page does not mention Tanzania. Treat as closed. Third-party
  directories still listing it (https://jobboardfinder.com/jobboard-brightermondaytanzania-tanzania)
  are stale.

### Job Web Tanzania (jobwebtanzania.com) - ACTIVE, free account, price not published
- Title: "Current Jobs in Tanzania 2026 | Tanzania's Number 1 Jobs Website"; header "Today:
  1725 Jobs"; first-page listings dated 20/Nov/2026. "Submit a Job" link at /submit-job/.
  Source: https://www.jobwebtanzania.com/
- Posting requires an account: "You must login or create an account in order to post a job or
  submit your resume"; "Create a free account"; "flexible posting options" with no prices.
  Source: https://www.jobwebtanzania.com/submit-job/
- Audience numbers: not found. Operator: not stated ("Copyright 2026 JobwebTanzania").

### Great Tanzania Jobs (greattanzaniajobs.com) - ACTIVE, cheapest with published audience
- Audience claims on the home page: "10,314 Active Email Subscribers", "15,359 WhatsApp Group
  Members", "79,874 Jobs Posted", "5,993 Total Companies"; listings dated 02-12-2026 (today).
  Source: https://www.greattanzaniajobs.com/
- Pricing per job, TSh: Standard 65,000 (email alerts and WhatsApp groups "three times",
  desktop pop-up, "Accessible via search engines"); Premium 85,000 ("Unlimited distribution in
  all channels including all Whatsapp groups", priority posting, stays near the top); Premium +
  Priority Distribution 120,000 (paid promotion "beyond search engines", extendable deadline,
  custom application email). Contact: tz@lafabsolution.com.
  Source: https://cdn.greattanzaniajobs.com/employer/service-pricing
  (Note: a search snippet for the same URL showed 35,000 / 65,000; the live page shows
  65,000 / 85,000 / 120,000. Use the live page.)

### Ajiriwa (ajiriwa.net) - ACTIVE, has a FREE tier
- "Simple plans for hiring in Tanzania", prices in TZS: Free ("Forever - no card required",
  1 active job post, ATS pipeline, AI match scores); Mid 40,000/month (5 posts); Top
  100,000/month (10 posts); Enterprise 200,000/month or 2,200,000/year (15 posts). Dar es
  Salaam address. Claims "Tanzania's largest pool of job seekers" with no figure.
  Source: https://www.ajiriwa.net/pricing

### Mabumbe (mabumbe.com / mabumbe.tz) - ACTIVE, paid
- Prices (snippet; pages behind Cloudflare): single posting TZS 50,000, 2 for 90,000, 4 for
  160,000; unlimited plans from TZS 220,000 per month to 1,300,000 per year; "your job goes
  live after approval". Source: https://mabumbe.com/post-a-job-online/
- Note: mabumbe.com also publishes NECTA results and government (Ajira Portal) roundups; it is a
  general traffic site, not a professional board.

### ProGigFinder (progigfinder.com) - small, USD pricing
- Standard $19 (about TSh 50,000), Featured $49, Premium $99, each 30 days; "34 jobs in Dar es
  Salaam" in the indexed snapshot; audience "more than 6,000 worker profiles" (not by country).
  Sources: https://www.progigfinder.com/post-a-job-tanzania , https://www.progigfinder.com/jobs-in-dar-es-salaam

### Africarrieres (africarrieres.com/tanzania) - listing counts, employer price not found
- "401 jobs in Tanzania" / "421 jobs" in indexed snapshots; the tarifs page shows candidate
  plans only ("Post a job" goes to sign-up, no fee shown). Employer price: not found.
  Sources: https://africarrieres.com/tanzanie/en , https://africarrieres.com/tanzania/en/tarifs

### Ajira.co.tz - aggregator of vacancies, employer terms not found
- "a job vacancy board for Tanzania"; "We never charge job seekers"; employer posting terms
  not stated; /employers returns 404. Source: https://ajira.co.tz/about-us
- Not to be confused with the government's Ajira Portal (PSRS), which is public-sector only
  (e.g. "773 government jobs published via Ajira Portal July 2026",
  https://mabumbe.com/jobs/773-government-jobs-published-via-ajira-portal-july-2026/).

### Jiji Tanzania (jiji.co.tz) - classifieds with a jobs section
- Dar es Salaam jobs section showed 21 results in the indexed snapshot (snippet). Page blocks
  fetching. Posting cost: not found. Source: https://jiji.co.tz/dar-es-salaam/jobs

### WhatJobs Tanzania (en-tz.whatjobs.com) - aggregator, exists
- Resolves (403 to tools), pages titled "What Jobs are available in Tanzania?" and "250 Jobs in
  Tanzania" in the index. Posting terms: not found. Source: https://en-tz.whatjobs.com/jobs?id=30861

### Not present in Tanzania (DNS does not resolve, 2026-12-02)
- Talent.com (`tz.talent.com`), Jora (`tz.jora.com`), ZoomTanzania (`www.zoomtanzania.com`).
- Adzuna: country list not verified (adzuna.com returns 403 and the search budget ran out).

### LinkedIn, for scale
- `tz.linkedin.com` answers 200. NapoleonCat (ad-audience estimates, not LinkedIn figures):
  "1 693 000 Linkedin users in Tanzania in September 2025, which accounted for 2.3% of its
  entire population"; 25-34 the largest group (880 000).
  Source: https://napoleoncat.com/stats/linkedin-users-in-tanzania/2025/08 and
  https://napoleoncat.com/stats/linkedin-users-in-tanzania/

## 2. Google for Jobs

### Is the job search experience live in Tanzania?
- Google's JobPosting documentation lists availability by region and says for "Sub-Saharan
  Africa: Entire region" (alongside "Latin America: Entire region", "North America: Entire
  region" and named countries elsewhere).
  Source: https://developers.google.com/search/docs/appearance/structured-data/job-posting
- Google's consumer help page only says "This feature is not available in all languages or
  countries" and names Kenya and Nigeria in an unrelated list; Tanzania is not named there.
  Source: https://support.google.com/websearch/answer/7498276
- Third-party `gl` lists disagree: SearchAPI lists "Tanzania, United Republic of" (`tz`) as a
  supported Google Jobs country (https://www.searchapi.io/docs/parameters/google-jobs/gl);
  SerpApi's list has 34 African countries and omits `tz`, while including Uganda, Rwanda,
  Mozambique and Zambia (https://serpapi.com/google-jobs-countries).
- Reading: Google's own doc says the whole of Sub-Saharan Africa is covered, so a correctly
  marked-up page should be eligible for Tanzanian searches. A live check from a Tanzanian IP
  (search "sales engineer jobs Dar es Salaam" and look for the jobs box) was not possible here
  and should be done by the owner before relying on it.

### JobPosting structured data (Google's documentation)
Source for everything in this section: https://developers.google.com/search/docs/appearance/structured-data/job-posting

REQUIRED
- `datePosted`: "The original date that employer posted the job in ISO 8601 format."
- `description`: "The full description of the job in HTML format." Must include
  responsibilities, qualifications, skills, working hours, education and experience
  requirements; can't be the same as `title`.
- `hiringOrganization`: "The organization offering the job position." Company name, not a
  location. (Organization with `name`, `sameAs`, `logo`.)
- `jobLocation`: the physical place where the employee reports to work; "you must include the
  `addressCountry` property". Not required only for fully remote jobs that carry
  `applicantLocationRequirements`.
- `title`: "The title of the job (not the title of the posting)." No job codes, addresses,
  dates, salaries or company names; don't overuse `!` or `*`; don't use `name` in place of `title`.

RECOMMENDED
- `applicantLocationRequirements`: where employees may be located; required for 100% remote
  jobs with a geographic restriction. Not needed for an in-office job.
- `baseSalary`: "The actual base salary for the job, as provided by the employer (not an
  estimate)"; `unitText` one of HOUR, DAY, WEEK, MONTH, YEAR; `minValue`/`maxValue` for a
  range. Only the employer can set it. (Omit if Sahihi will not publish pay.)
- `directApply`: boolean, "whether the associated URL enables direct application"; Google
  "is still developing how it uses this property".
- `employmentType`: FULL_TIME, PART_TIME, CONTRACTOR, TEMPORARY, INTERN, VOLUNTEER, PER_DIEM, OTHER.
- `identifier`: "The hiring organization's unique identifier for the job" (PropertyValue
  with `name` and `value`).
- `jobLocationType`: "TELECOMMUTE" for 100% remote jobs only. Do NOT set it for an in-office role.
- `validThrough`: "The date when the job posting will expire in ISO 8601 format." Omit if there
  is no end date.
- Beta: `educationRequirements` (with `credentialCategory`), `experienceRequirements` (with
  `monthsOfExperience`), `experienceInPlaceOfEducation`. For "5 years" use
  `experienceRequirements.monthsOfExperience: 60`.

HOW TO MARK AN IN-OFFICE JOB IN DAR ES SALAAM
- Give `jobLocation` as a Place with a PostalAddress: `streetAddress`, `addressLocality`
  ("Dar es Salaam"), `addressRegion`, `postalCode`, `addressCountry` ("TZ"). `addressCountry`
  is mandatory; "include as many location properties as possible". Omit `jobLocationType` and
  `applicantLocationRequirements` entirely. Multiple sites would be an array of `jobLocation`.
- Google's own example (non-remote):
  ```json
  {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": "Software Engineer",
    "description": "<p>...</p>",
    "identifier": { "@type": "PropertyValue", "name": "Google", "value": "1234567" },
    "datePosted": "2024-01-18",
    "validThrough": "2024-03-18T00:00",
    "employmentType": "CONTRACTOR",
    "hiringOrganization": { "@type": "Organization", "name": "Google",
      "sameAs": "https://www.google.com", "logo": "https://www.example.com/images/logo.png" },
    "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress",
      "streetAddress": "1600 Amphitheatre Pkwy", "addressLocality": "Mountain View",
      "addressRegion": "CA", "postalCode": "94043", "addressCountry": "US" } },
    "baseSalary": { "@type": "MonetaryAmount", "currency": "USD",
      "value": { "@type": "QuantitativeValue", "value": 40.00, "unitText": "HOUR" } }
  }
  ```

TECHNICAL GUIDELINES AND POLICIES
- "The JobPosting markup must only be used on pages that contain a single job posting." No
  markup on list pages or search results; put it on "the most detailed leaf page possible".
- The markup must be on the same page as the visible description; "Don't mark up content that
  is not visible to readers of the page"; "Your structured data must be a true representation
  of the page content". Source: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- "Job postings must provide a way to apply"; users must see the details without logging in;
  no incomplete descriptions; no fees charged to applicants.
- Expiring: set `validThrough` to a past date, or return 404/410, or remove the markup; remove a
  filled job before its expiry. "failure to act on time may lead to a manual action".
- Test with the Rich Results Test; "Google does not guarantee that features that consume
  structured data will show up in search results."

CAN A SINGLE-PAGE CAREERS PAGE ON A COMPANY SITE APPEAR?
- Yes, provided the page carries exactly one job. The rule is one JobPosting per page, so a
  `/careers` page with a single vacancy (the Sales Engineer) and its markup is eligible. If a
  second vacancy is added, each needs its own URL (`/careers/sales-engineer`) and `/careers`
  becomes an unmarked list page. Google Search Central's Indexing API also exists specifically
  for this page type: "The Indexing API can only be used to crawl pages with either JobPosting or
  BroadcastEvent embedded in a VideoObject"; prerequisites are enabling the API, a service
  account, and ownership verified in Search Console.
  Sources: https://developers.google.com/search/apis/indexing-api/v3/quickstart ,
  https://developers.google.com/search/docs/appearance/structured-data/job-posting ("For job
  posting URLs, we recommend using the Indexing API instead of sitemaps"; keep the page in the
  sitemap with an accurate lastmod as well).
- Fuzu advertises "Google Jobs integration" with its Starter post (snippet,
  https://www.fuzu.com/employers), so a Fuzu listing may surface in Google's job box as a
  second route to the same result.

### Aggregators that scrape company careers pages
- Careerjet: indexes "job boards and company career pages" (third-party descriptions above);
  has a Tanzania domain. Source: https://www.careerjet.co.tz/ ; https://www.manatal.com/integrations/careerjet-organic
- Jooble: takes jobs "directly from your career site" via feed/ATS, but has no Tanzania site.
  Source: https://jooble.org/partner/advertise ; https://jooble.org/
- WhatJobs: has a Tanzania domain (en-tz.whatjobs.com); intake method not found.
- Google for Jobs itself is the scraper that matters: Googlebot reads the JobPosting markup on
  the company page; no account, feed or fee. Source: the job-posting doc above.
- Adzuna, Talent.com, Jora: no Tanzania domain found (Talent.com and Jora do not resolve;
  Adzuna not verified).

## 3. Verdict for Sahihi
1. Own careers page on sahihicc.com with one JobPosting per vacancy, Indexing API ping, Rich
   Results Test pass: free, reaches Google for Jobs (Sub-Saharan Africa is covered per
   Google's doc) and Careerjet's index. Needs an SEO-STRATEGY row before it is built.
2. Great Tanzania Jobs, Premium TSh 85,000: the only Tanzanian board publishing audience
   numbers (10,314 email, 15,359 WhatsApp) and listings dated today.
3. Ajiriwa free tier (1 active post) and Job Web Tanzania (free account, 1,725 live jobs,
   price on request): both cost nothing to try.
4. Fuzu Starter 60 USD: the one pan-African board that names Tanzania; also pushes to Google Jobs.
5. Skip: Indeed (no TZ site), Glassdoor (is Indeed), Jooble, MyJobMag, Jobberman, BrighterMonday
   TZ (redirects to TATC), Talent.com, Jora, ZoomTanzania.

## 4. Not verified (search budget ran out)
- Adzuna's country list.
- Whether a Tanzania-based employer can post a Dar es Salaam job on another Indeed country site.
- Live confirmation that the Google jobs box renders for searches made from Tanzania.
- Mabumbe's and Jiji's current prices beyond search snippets (pages behind Cloudflare).
- Careerjet Tanzania's live job count and employer terms (anti-bot wall).
