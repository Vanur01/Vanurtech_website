const blogDataJSON = {
    "success": true,
    "statusCode": 200,
    "message": "Blogs fetched successfully",
    "result": {
        "blogs": [
            {
                "_id": "69fb1aa530911d7327b16305",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "Website Not Showing on Google? 7 Real Reasons and How to Fix Each One",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">You launched your website, shared the link, and waited. Then you searched your business name on Google—and nothing showed up. Your site is live, but Google does not seem to know it exists.</p>
<p class="text-gray-300 leading-relaxed mb-4">That is more common than you think. Indexing problems usually have a clear cause, and most fixes are simple once you know what to check. This guide walks through seven real reasons a website does not show on Google, and what to do for each one.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Introduction</h2>
<p class="text-gray-300 leading-relaxed mb-4">Being online is not the same as being in Google search. Google must discover your pages, crawl them, and store them in its index before they can appear when people search. If any step fails, your site can stay invisible even though it works fine in the browser.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">1. First check: site:yourdomain.com</h2>
<p class="text-gray-300 leading-relaxed mb-4">Open Google and search <strong>site:yourdomain.com</strong> (use your real domain). This shows pages Google has indexed from your site. Zero results means Google has little or nothing stored for you yet—but it is only a quick check, not a full report. For details, use Google Search Console.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">2. Your website is new</h2>
<p class="text-gray-300 leading-relaxed mb-4">New sites need time. Google’s crawlers discover billions of pages; a brand-new domain may take days or weeks to appear. Speed things up by verifying your site in <strong>Google Search Console</strong>, submitting your XML sitemap, and requesting indexing for your home page and main service pages.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">3. A noindex tag was left on after development</h2>
<p class="text-gray-300 leading-relaxed mb-4">Developers often block search engines while a site is in staging. A <strong>noindex</strong> meta tag or header tells Google not to list the page. Ask your developer to view page source and search for “noindex”. Remove it on every page you want in search before you go live.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">4. robots.txt is blocking Google</h2>
<p class="text-gray-300 leading-relaxed mb-4">The <strong>robots.txt</strong> file at your domain root tells crawlers what they may fetch. A line like <code>Disallow: /</code> blocks the whole site. Check <code>https://yourdomain.com/robots.txt</code> and fix rules carefully—this file is powerful.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">5. Google cannot find your pages</h2>
<p class="text-gray-300 leading-relaxed mb-4">Google needs links to discover URLs. A single home page with no internal links to other pages makes discovery slow. Add clear navigation, link important pages from the home page, and keep an XML sitemap listed in Search Console and robots.txt.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">6. Crawled – currently not indexed</h2>
<p class="text-gray-300 leading-relaxed mb-4">Search Console sometimes shows “Crawled – currently not indexed”. Google visited the page but chose not to store it—often because content is thin, duplicate, or not useful enough. Improve the page with original, helpful text and internal links instead of requesting indexing again and again.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">7. JavaScript-rendered content</h2>
<p class="text-gray-300 leading-relaxed mb-4">If important text loads only after heavy JavaScript runs, Google may miss it. Important content should be in the HTML or reliably rendered. Ask your developer to test with Search Console’s URL inspection and “View crawled page”.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Domain, canonical, and security checks</h2>
<p class="text-gray-300 leading-relaxed mb-4">Use one primary domain (for example <strong>www</strong> or non-www), set correct <strong>canonical</strong> URLs, fix redirect chains, and serve the site over <strong>HTTPS</strong>. Mixed security warnings push visitors and search engines away.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Local businesses in Odisha</h2>
<p class="text-gray-300 leading-relaxed mb-4">If you serve Bhubaneswar, Cuttack, or other Odisha cities, say so clearly on your site—on the home page, contact page, and service pages. Add your business to Google Business Profile, keep name, address, and phone consistent, and link from your website. Combine that with solid <a href="/seo-services-india" class="text-purple-400 hover:text-purple-300 underline">SEO services</a> for better local visibility.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">10-minute checklist</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Verify site in Google Search Console</li>
<li>Submit XML sitemap and confirm it is read without errors</li>
<li>Review robots.txt and remove accidental blocks</li>
<li>Check for noindex on live pages</li>
<li>Confirm canonical tags point to the correct URL</li>
<li>Link key pages from the home page and main menu</li>
<li>Make sure important content is visible without relying only on JavaScript</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How long until a website appears on Google?</h2>
<p class="text-gray-300 leading-relaxed mb-4">There is no fixed date. Some pages appear in a few days; others take longer. Focus on technical basics and useful content rather than shortcuts. Rankings come after indexing, and they depend on competition and quality.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4"><strong>Do I need to pay Google to appear in search?</strong> No. Organic listings are free; you only pay if you run ads.</p>
<p class="text-gray-300 leading-relaxed mb-4"><strong>I submitted my sitemap. Why am I still not visible?</strong> Submission does not guarantee indexing. Fix blocking issues and strengthen page content.</p>
<p class="text-gray-300 leading-relaxed mb-4"><strong>Should I keep requesting indexing every day?</strong> No. Repeated requests do not help if the underlying problem is still there.</p>
<div class="bg-purple-900/20 p-6 rounded-xl mt-12">
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Talk to us</h2>
<p class="text-gray-300 leading-relaxed mb-4">Not sure which step is blocking your site? Vanurtech Media can audit indexing, sitemaps, and on-page SEO and tell you what to fix first. <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">Book a free consultation</a> with our Bhubaneswar team.</p>
</div>`,
                "tags": ["Website Not Showing on Google", "Website not indexed by Google", "How to index website on Google", "Google Search Console indexing", "Website indexing problems", "Google not crawling my website"],
                "coverImage": "/images/blogs/website-not-showing-on-google-hero.png",
                "coverImageAlt": "Laptop showing Google search with no results and headline Website Not Showing on Google",
                "readingTime": 6,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "website-not-showing-on-google",
                "seoTitle": "Website Not Showing on Google? 7 Reasons and Fixes (2026)",
                "seoDescription": "Your website is live but missing from Google? Check these 7 common causes, from a forgotten noindex tag to robots.txt mistakes, and fix them step by step.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16306",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "Website Design Company in Bhubaneswar, Odisha: Why Your Business Needs a Professional Website",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">Many shop owners in Bhubaneswar, Cuttack, and Rourkela say the same things about their website. &quot;My nephew made it.&quot; &quot;I made it on a free site.&quot; &quot;I have an Instagram page, that is enough.&quot;</p>
<p class="text-gray-300 leading-relaxed mb-4">These answers are fine when money is tight. But your website is often the first thing a new customer sees. They see it before they call you or visit your shop. If you are looking for a website design company in Bhubaneswar or anywhere in Odisha, this article explains what a professional team gives you, and how to choose a good one.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What customers do before they contact you</h2>
<p class="text-gray-300 leading-relaxed mb-4">Think about how you search. You need a doctor or a designer, so you search on your phone. You open two or three websites. In a few seconds you decide who looks safe to trust.</p>
<p class="text-gray-300 leading-relaxed mb-4">Your customers do the same. If your site is slow, looks old, or does not fit the phone screen, they leave. They do not tell you. You never know you lost them.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Why your business needs a professional website: 6 reasons</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Trust. A clean design, clear words, and good photos tell the visitor that your business is serious. Broken images, spelling mistakes, and a &quot;Not secure&quot; warning tell them the opposite.</li>
<li>A good phone experience. Most people in India browse on a phone. A professional team designs for the phone first and tests on real phones.</li>
<li>Speed. Big images and cheap hosting make a site slow. Slow sites make visitors angry and can hurt your Google ranking. Professionals make images small and choose good hosting.</li>
<li>Google can read your site. A site needs proper titles, headings, and a sitemap so Google understands it. For local business, your city and services should be written clearly. No honest company can promise page one on Google, but good work removes common mistakes.</li>
<li>Safety and updates. A website needs care after launch. Software must be updated, SSL must be renewed, and backups must be taken. Ask who does this after the site goes live.</li>
<li>More enquiries. A website should bring calls, WhatsApp messages, or orders. A good design puts the call button and contact form where people expect them.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Website design company vs freelancer vs free template</h2>
<p class="text-gray-300 leading-relaxed mb-4">Free template: Lowest cost; design looks like many other sites; SEO and speed are your responsibility; online forums only for help; best for trying a new idea.</p>
<p class="text-gray-300 leading-relaxed mb-4">Freelancer: Low to medium cost; design depends on the person; SEO and speed are not always included; help depends on the person; best for small, simple sites.</p>
<p class="text-gray-300 leading-relaxed mb-4">Design company: Medium to higher cost; design made for your business; SEO and speed usually included; help after launch should be written in the agreement; best for businesses that need leads.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to choose a website design company in Odisha</h2>
<p class="text-gray-300 leading-relaxed mb-4">Ask these questions before you pay anything:</p>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Can I open websites you have made? Please share live links, not only pictures.</li>
<li>Who will own the domain, hosting, and website files? The answer should be &quot;you&quot;.</li>
<li>What is included? Number of pages, phone design, basic SEO, speed work, contact form.</li>
<li>How many weeks will it take?</li>
<li>What help do I get after launch, and what will it cost?</li>
<li>Can I talk to one of your old clients?</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">Warning signs: a price much lower than everyone else, no written scope, no login details given to you, or a promise of &quot;guaranteed first page on Google&quot;.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How a good project works</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Talk. You explain your business and goals. The team asks many questions.</li>
<li>Design. You see the home page design before the building starts.</li>
<li>Build. The team builds the site and adds your content.</li>
<li>Test. Forms, links, and phone numbers are checked on phone and laptop.</li>
<li>Launch. Domain, SSL, and Google Search Console are set up.</li>
<li>Support. The team fixes problems and does updates.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4">How long does it take? A simple business site often takes a few weeks. A bigger site with special features takes longer. Fast replies from you also help.</p>
<p class="text-gray-300 leading-relaxed mb-4">I have Instagram. Do I still need a website? Yes. You do not own your social page, and the rules can change anytime. A website is yours, and people find it when they search on Google.</p>
<p class="text-gray-300 leading-relaxed mb-4">Can I change the text and photos myself? Usually yes. Tell the company at the start that you want this.</p>
<p class="text-gray-300 leading-relaxed mb-4">How much does website design cost in Odisha? The price depends on the number of pages, the design work, and extra features like online payment or a booking form. Ask each company for a written quote that lists what is included. Be careful if one quote is far lower than the others.</p>
<p class="text-gray-300 leading-relaxed mb-4">What is the difference between web design and web development? Web design is how the site looks and feels. Web development is the code that makes it work. Most companies do both, so ask for one clear plan.</p>
<div class="bg-purple-900/20 p-6 rounded-xl mt-12">
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Talk to us</h2>
<p class="text-gray-300 leading-relaxed mb-4">Not sure where to start? Tell us about your business and what you want your website to do. We will tell you what we think you need, how long it will take, and what it will cost. We keep the talk simple, no technical jargon. Our team is in Bhubaneswar, so you can call us.</p>
</div>
<p class="text-gray-300 leading-relaxed mb-4"><a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">Book a free consultation</a> with our team.</p>
</div>`,
                "tags": ["website design company in Odisha", "website design company in Bhubaneswar", "web design company in Odisha", "professional website design", "website for small business"],
                "coverImage": "/images/blogs/website-design-company-odisha-hero.png",
                "coverImageAlt": "Vanur Media IT consultation meeting about web and software services in Bhubaneswar",
                "readingTime": 4,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "website-design-company-odisha",
                "seoTitle": "Website Design Company in Odisha: 6 Reasons You Need One",
                "seoDescription": "Looking for a website design company in Bhubaneswar or Odisha? See 6 reasons your business needs a professional website, and 6 questions to ask before you hire.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16307",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "Mobile-Friendly Website: Why Mobile Optimization Matters for Your Business",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">Open your own website on your phone right now. Is the text easy to read? Can you tap the buttons without zooming? Does it open fast?</p>
<p class="text-gray-300 leading-relaxed mb-4">If the answer is &quot;no&quot; to any of these, you are losing customers. A mobile-friendly website is no longer a &quot;nice to have&quot;. It is where most of your visitors will meet your business first. Mobile optimization simply means making your site easy to read, tap, and use on a small screen.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Why a mobile-friendly website matters</h2>
<p class="text-gray-300 leading-relaxed mb-4">Most people in India use their phone to go online. When they need a plumber, a school, or a software company, they search on the phone and open a few websites. They do not wait. If a page is hard to use, they press back and open the next one.</p>
<p class="text-gray-300 leading-relaxed mb-4">That means a site that works only on a laptop is closed to many of your customers.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Google looks at your mobile site first</h2>
<p class="text-gray-300 leading-relaxed mb-4">Google uses the mobile version of your pages to decide how to list them in search. This is called mobile-first indexing. So if your phone version is weak, slow, or has less content than your laptop version, it can hurt how you show up on Google.</p>
<p class="text-gray-300 leading-relaxed mb-4">In simple words: Google checks your website the way a person with a phone sees it.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">6 signs your website is not mobile friendly</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>The text is so small that you have to zoom in to read.</li>
<li>You have to scroll sideways to see the whole page.</li>
<li>Buttons and links are too close, so you tap the wrong one.</li>
<li>Images are cut or too big for the screen.</li>
<li>A pop-up covers the whole page and is hard to close.</li>
<li>The page takes a long time to open on mobile data.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">If you see even two of these, your site needs work.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to test your website in 5 minutes</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Use your own phone. Open your home page, a service page, and your contact page. Try to call, fill the form, and open the menu.</li>
<li>Try another phone. Ask a friend with a different phone size to open it. A site can look fine on one phone and broken on another.</li>
<li>Run PageSpeed Insights. Paste your web address in Google's free PageSpeed Insights tool and read the mobile result.</li>
<li>Use Chrome on a laptop. Right-click the page, choose Inspect, and click the small phone icon. You can see how the page looks on different phone sizes.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">8 easy fixes for a better mobile website</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Use a responsive design. The layout should change by itself to fit any screen. Most modern websites are built this way.</li>
<li>Add the viewport tag. This small line of code tells the phone to show the page at the right size. Ask your developer to check that it is in your page:</li>
</ol>
<p class="text-gray-300 leading-relaxed mb-4">&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;</p>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Make text easy to read. Use a body text size around 16 pixels or bigger. Keep enough space between lines.</li>
<li>Make buttons easy to tap. Buttons should be big, with space around them, so a thumb can tap them without a mistake.</li>
<li>Make images smaller. Big photos slow down the page. Compress them before you upload, and use modern formats like WebP.</li>
<li>Remove annoying pop-ups. If you must use one, make it small and easy to close.</li>
<li>Keep the menu simple. Use a clean menu with only the main pages. Put the most important one, like Contact, where people can find it quickly.</li>
<li>Add a call button and a WhatsApp button. For local businesses in Odisha, many customers prefer to call or send a WhatsApp message. Make that a single tap.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Responsive website or a separate mobile site?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Responsive website: One site that fits every screen; lower maintenance cost; good for Google; best for most businesses.</p>
<p class="text-gray-300 leading-relaxed mb-4">Separate mobile site: Two different sites; higher maintenance; harder to manage for Google; suitable only for rare cases.</p>
<p class="text-gray-300 leading-relaxed mb-4">Mobile app: Separate app people install; highest cost; not a replacement for website search; best for services customers use every day.</p>
<p class="text-gray-300 leading-relaxed mb-4">For most small and medium businesses, a responsive website is the right choice.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common mistakes to avoid</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Hiding important content on the mobile version.</li>
<li>Using a heavy slider or video that slows the page.</li>
<li>Making a design that looks good on the designer's laptop but was never tested on a real phone.</li>
<li>Forgetting the contact form. A long form with many fields is hard to fill on a phone.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Quick checklist</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Text is readable without zooming.</li>
<li>No sideways scrolling.</li>
<li>Buttons are big and easy to tap.</li>
<li>Page opens fast on mobile data.</li>
<li>Call and WhatsApp buttons work.</li>
<li>Forms are short.</li>
<li>Tested on at least two different phones.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4">Does a mobile-friendly website help my Google ranking? It helps. Google checks the mobile version of your pages first, and a site that is hard to use on a phone can lose visitors quickly. A good mobile site does not guarantee page one, but a bad one makes it harder.</p>
<p class="text-gray-300 leading-relaxed mb-4">How much does it cost to make my website mobile friendly? It depends on how your site is built. Some sites need small fixes. Old sites often need a new design. Ask for a written quote that says exactly what will be changed.</p>
<p class="text-gray-300 leading-relaxed mb-4">Do I need a mobile app? Most businesses do not. A fast, responsive website is enough to start. An app makes sense when customers use your service every day.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Need help with your website?</h2>
<p class="text-gray-300 leading-relaxed mb-4">If your website is hard to use on a phone, we can check it and tell you what to fix first. The Vanurtech Media team is in Bhubaneswar. You can call us or book a free consultation.</p>`,
                "tags": ["mobile-friendly website", "mobile optimization", "responsive website design", "website not mobile friendly", "mobile website for business"],
                "coverImage": "/images/blogs/mobile-friendly-website-why-it-matters-hero.png",
                "coverImageAlt": "Laptop and smartphone showing the same responsive Vanur Media website with Fully Responsive feature highlighted",
                "readingTime": 5,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "mobile-friendly-website-why-it-matters",
                "seoTitle": "Mobile-Friendly Website: Why It Matters (and How to Fix Yours)",
                "seoDescription": "Is your website hard to use on a phone? Learn why a mobile-friendly website matters for customers and Google, how to test yours, and 8 easy fixes.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T08:30:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16308",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "IT and Software Companies in Bhubaneswar (2026): A Simple Guide",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">Bhubaneswar is one of the main IT cities in Eastern India. Big names like Infosys, TCS, and Wipro work here, and so do many Odisha-born software companies.</p>
<p class="text-gray-300 leading-relaxed mb-4">This guide lists 10 well-known IT and software companies in Bhubaneswar. It is not a ranking. We do not say one is better than another. The order is only to help you read: first the big national and global firms, then two companies that started in Odisha.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Why Bhubaneswar became an IT city</h2>
<p class="text-gray-300 leading-relaxed mb-4">The city has dedicated IT zones. Infocity is the best known, with an IT Special Economic Zone and a second area called Infovalley. There is also an STPI centre (Software Technology Parks of India). Good colleges such as IIT Bhubaneswar and KIIT supply young engineers.</p>
<p class="text-gray-300 leading-relaxed mb-4">Odisha news reports say that between 2018 and 2024 more than 27,000 young people got jobs in IT companies in the state, and that about 80 per cent of them are from Odisha. [Source: Sambad English. Please re-check the number before you publish.]</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Large national and global companies in Bhubaneswar</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Infosys. Infosys has a campus in Infocity (Plot E/4). It was one of the first big IT companies to set up in the city and was the first anchor company in the Infocity IT SEZ.</li>
<li>Tata Consultancy Services (TCS). TCS runs a campus called TCS Kalinga Park in Bhubaneswar. It opened in January 2009 and has been expanded since then.</li>
<li>Wipro. Wipro has a campus in Infocity. It also runs a business process services office in Saheed Nagar.</li>
<li>Tech Mahindra. Tech Mahindra has development centres in the Chandrasekharpur area. It has been in the city for more than 25 years and has added new blocks over time.</li>
<li>Capgemini. Capgemini opened its first campus in Bhubaneswar at Infocity in 2019.</li>
<li>LTIMindtree. This company was formed when L&amp;T Infotech and Mindtree joined. Mindtree already had a presence in Bhubaneswar, and LTIMindtree is listed among the IT companies in the city.</li>
<li>Cognizant. Cognizant has a delivery centre in Bhubaneswar and is listed among the IT services companies in the city.</li>
<li>IBM. IBM has an office in Bhubaneswar and is regularly listed among the large IT firms in the city.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Software companies that started in Odisha</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Mindfire Solutions. Mindfire was founded in 1999 and is headquartered in Bhubaneswar, in the Infocity area of Patia. It builds custom software for clients in other countries, including web and mobile apps and software testing.</li>
<li>CSM Technologies. CSM Technologies was incorporated in 1998 and is based in Bhubaneswar, with an address in Infocity. It works on software and digital projects for businesses and government clients.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Where do IT companies work in the city?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Most of the companies above are in a few areas: Infocity and Patia, Chandrasekharpur, and Saheed Nagar. If you are visiting for a meeting or an interview, check the exact address on the company's own website before you travel.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to choose an IT company for your project</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>How big is my project? A large company system with many users may need a big firm. A business website, a CRM for your team, or a small app is often better with a local team that talks to you directly.</li>
<li>Who will I talk to? Ask who will manage your project, and how often you will get updates.</li>
<li>Can I see past work? Ask for live links, not only pictures.</li>
<li>Who owns the code and accounts? Your contract should say that you own them.</li>
<li>What happens after launch? Ask about support, fixes, and the cost.</li>
<li>Is the price in writing? Get a written scope and a written quote.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">If you are looking for a job</h2>
<p class="text-gray-300 leading-relaxed mb-4">Bhubaneswar IT companies hire freshers and experienced engineers. Check the careers page on each company's own website for open roles, and read recent reviews from current staff before you decide.</p>
<p class="text-gray-300 leading-relaxed mb-4">[Add one short paragraph from your own experience here. Write only things you can stand behind.]</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">A note about us</h2>
<p class="text-gray-300 leading-relaxed mb-4">We are Vanurtech Media, a software company in Bhubaneswar. We build websites, custom CRM, SaaS products, and AI automation for businesses. We did not put ourselves on this list, because we do not think we should rank ourselves. If you want to talk about a project, you are welcome to contact us.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4">Which are the biggest IT companies in Bhubaneswar? Infosys, TCS, Wipro, and Tech Mahindra are among the best known, and all of them have large campuses in the city.</p>
<p class="text-gray-300 leading-relaxed mb-4">Which area of Bhubaneswar has the most IT companies? Infocity, Patia, and Chandrasekharpur have the most IT offices and campuses.</p>
<p class="text-gray-300 leading-relaxed mb-4">Are there Odisha-based software companies in Bhubaneswar? Yes. Mindfire Solutions and CSM Technologies are two examples that are headquartered in the city.</p>
<p class="text-gray-300 leading-relaxed mb-4">Is this list a ranking? No. It is a simple guide to well-known companies. The order does not show quality.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Sources and checks</h2>
<p class="text-gray-300 leading-relaxed mb-4">We checked the company details above in December 2026 against public pages, including Business Standard (TCS, Wipro, Tech Mahindra expansion news), the Odisha IT department page on Infocity, Wikipedia's page on the software industry in Odisha (Capgemini's first campus at Infocity), company profile pages for Mindfire Solutions, and Sambad English (IT jobs data). Company details change, so please check the company's own website for the latest address and services. If you find a mistake, tell us and we will fix it.</p>`,
                "tags": ["IT companies in Bhubaneswar", "software companies in Bhubaneswar", "IT parks in Bhubaneswar", "Infocity Bhubaneswar", "software development company in Odisha"],
                "coverImage": "/images/blogs/it-software-companies-in-bhubaneswar-hero.png",
                "coverImageAlt": "Laptop displaying IT and software companies in Bhubaneswar with Lingaraj Temple skyline",
                "readingTime": 6,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "it-software-companies-in-bhubaneswar",
                "seoTitle": "IT and Software Companies in Bhubaneswar (2026 Guide)",
                "seoDescription": "A simple guide to 10 well-known IT and software companies in Bhubaneswar, where they are based, and how to choose one for your project or career.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16309",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "Business Automation: How It Works and Where to Start (Simple Guide for 2026)",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">Think about one ordinary day in your business. A customer fills a form on your website. Someone has to see it, type the details into a sheet, send a reply, tell the sales person, and remember to follow up after two days.</p>
<p class="text-gray-300 leading-relaxed mb-4">If even one step is missed, the customer goes to someone else. Business automation is about making those steps happen by themselves, so people can spend time on work that needs a human.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What is business automation?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Business automation means using software to do repeated tasks without a person pressing buttons each time. You set a rule once: &quot;when this happens, do that&quot;. After that the software follows the rule every time.</p>
<p class="text-gray-300 leading-relaxed mb-4">In IT solutions, this can be small (an email that goes out when someone signs up) or big (a full system that connects your website, CRM, accounts, and WhatsApp).</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Automation, AI, and chatbots: what is the difference?</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Automation follows fixed rules. If A happens, do B. It is predictable.</li>
<li>AI can read text, understand a question, or make a suggestion. It is useful when the situation is not always the same.</li>
<li>A chatbot is one tool that talks to customers. It may use fixed rules, AI, or both.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">Many good systems use both. For example, a rule saves a new lead in your CRM, and AI helps write a first reply or sort the lead by what the customer asked.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">7 simple examples for a small or medium business</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Save every enquiry in one place. A website form sends the details straight to your CRM, so nothing sits in an email inbox.</li>
<li>Reply quickly. A WhatsApp or email message goes to the customer within seconds, saying you got the enquiry. Note that WhatsApp has its own rules for business messages, such as approved message templates, so set this up properly.</li>
<li>Assign leads to the right person. New leads go to the sales team member who handles that city or service, and that person gets a phone alert.</li>
<li>Follow-up reminders. If nobody has replied after two days, the system creates a task for you.</li>
<li>Payment and invoice reminders. The system sends a polite reminder before and after the due date.</li>
<li>Reports without typing. A weekly sales summary arrives in your inbox without anyone opening a spreadsheet.</li>
<li>Alerts when something breaks. If your website goes down or a form stops working, you get a message right away.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What automation does for a business</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Saves time. Repeated tasks stop eating your day.</li>
<li>Fewer mistakes. Software does not forget a step or mistype a phone number.</li>
<li>Faster replies. Customers hear from you quickly, which matters a lot when they are comparing two or three companies.</li>
<li>Clear records. Every enquiry, message, and task is saved in one place.</li>
<li>Your team can grow without chaos. The same process works for 10 enquiries or 100.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">Automation will not fix a weak product or a confusing offer. It makes a good process faster. It does not make a bad process good.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to start in 5 steps</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Pick one task that annoys you. Choose something you do again and again, such as answering new enquiries.</li>
<li>Write the steps on paper. If you cannot explain the steps clearly, software cannot follow them.</li>
<li>Start small. Automate one flow first. Do not try to change the whole business in one go.</li>
<li>Test it with your own phone and email. Fill your own form and see every message and task that appears.</li>
<li>Check it every week for a month. Fix small problems early, then add the next flow.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Mistakes to avoid</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Automating a process that nobody has thought through.</li>
<li>Sending too many automatic messages, which annoys customers.</li>
<li>Having no human fallback. A customer with a special problem should be able to reach a real person.</li>
<li>Forgetting about data safety. Customer details need proper protection and access control.</li>
<li>Buying a big, expensive system before trying a small workflow.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Ready-made tools or a custom system?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Ready-made tools: No-code workflow tools and CRM apps with automation; fast setup; lower initial cost; good for common tasks; best for starting small.</p>
<p class="text-gray-300 leading-relaxed mb-4">Custom-built system: Software built for your exact process; takes longer; higher initial cost; made for your needs; best for special rules, many systems to connect, or fast growth.</p>
<p class="text-gray-300 leading-relaxed mb-4">Many businesses start with ready-made tools, and move to a custom system when the process becomes too special for a standard product.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Quick checklist before you automate</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>I know which task I want to automate.</li>
<li>I have written down every step.</li>
<li>I know who should get each alert.</li>
<li>A real person can take over when needed.</li>
<li>Customer data is stored safely.</li>
<li>I will review the results weekly.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4">Is business automation only for big companies? No. Small businesses often get the clearest benefit, because one person is doing many jobs. A single flow that handles new enquiries can already save hours each week.</p>
<p class="text-gray-300 leading-relaxed mb-4">Will automation replace my staff? It is meant to remove boring repeated work, not to replace people. Your team can then spend time on customers, sales, and problem solving.</p>
<p class="text-gray-300 leading-relaxed mb-4">How much does it cost? It depends on how many steps and tools are involved. A simple flow with ready-made tools costs less than a custom system. Ask for a written quote that lists exactly what will be automated.</p>
<p class="text-gray-300 leading-relaxed mb-4">Do I need AI? Not always. Many useful automations are simple rules. AI helps when messages or situations vary a lot.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Need help getting started?</h2>
<p class="text-gray-300 leading-relaxed mb-4">If you are not sure which task to automate first, we can look at how your business works and suggest one small flow to start with. The Vanurtech Media team is in Bhubaneswar. You can call us or book a free consultation.</p>`,
                "tags": ["business automation", "automation in IT solutions", "workflow automation", "CRM automation", "AI automation for small business"],
                "coverImage": "/images/blogs/business-automation-guide-hero.png",
                "coverImageAlt": "Vanur Media tech team collaborating on laptops in a modern office workspace",
                "readingTime": 5,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "business-automation-guide",
                "seoTitle": "Business Automation: What It Is and Where to Start (2026)",
                "seoDescription": "What is business automation? A simple guide with real examples, how to start small, what to avoid, and when to ask for help. Made for small and medium businesses.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16310",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "Website Speed and Sales: How a Fast Website Helps You Earn More",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">You click a link, and nothing happens. You wait two seconds, three seconds. Then you press back and open the next result.</p>
<p class="text-gray-300 leading-relaxed mb-4">Your customers do exactly the same. They rarely tell you. They just leave, and the sale goes to someone else.</p>
<p class="text-gray-300 leading-relaxed mb-4">This guide explains how website speed connects to sales, what the research says, and what you can do about it.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Does a faster website really bring more sales?</h2>
<p class="text-gray-300 leading-relaxed mb-4">The honest answer is: it often helps, but not by magic. A fast site will not sell a product nobody wants. But a slow site makes it harder for people who already want to buy.</p>
<p class="text-gray-300 leading-relaxed mb-4">There is one well-known study on this. It was called &quot;Milliseconds Make Millions&quot;. Google asked Deloitte to study mobile websites of 37 brands in Europe and the US, with more than 30 million visits.</p>
<p class="text-gray-300 leading-relaxed mb-4">The researchers looked at what happens when pages become just 0.1 second faster. Here is what they found:</p>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Retail websites: conversions went up by 8.4%, and the average order value went up by 9.2%.</li>
<li>Travel websites: conversions went up by 10.1%.</li>
<li>Lead generation websites: the number of people who went from the first form step to submitting the form went up by 21.6%.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">Three things to keep in mind when you read these numbers:</p>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>The study was ordered by Google.</li>
<li>It looked at brands in Europe and the US, not Indian small businesses.</li>
<li>The speed gain was small (0.1 second) but it had to happen on every page of the customer's journey, across several speed measures.</li>
</ol>
<p class="text-gray-300 leading-relaxed mb-4">So please do not promise yourself &quot;8% more sales&quot;. Take it as a sign that speed matters at every step, even small improvements.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Why slow websites lose customers</h2>
<p class="text-gray-300 leading-relaxed mb-4">People are impatient on phones. Most visitors use mobile data, often on an average connection. Every extra second feels long.</p>
<p class="text-gray-300 leading-relaxed mb-4">Slow means &quot;not trustworthy&quot;. If a page hangs while someone is entering a phone number or card details, they start to worry.</p>
<p class="text-gray-300 leading-relaxed mb-4">Forms and checkout suffer first. The pages that matter most for sales, like product pages, the cart, and the enquiry form, are usually the heaviest.</p>
<p class="text-gray-300 leading-relaxed mb-4">Google notices too. Google uses page experience, including speed, as one of many signals. Good content matters more, but if two pages are close, a faster one has a small advantage. A slow site can also make it harder for Google to crawl you properly.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What does &quot;fast&quot; mean? The 3 numbers Google uses</h2>
<p class="text-gray-300 leading-relaxed mb-4">Largest Contentful Paint (LCP): how quickly the main content appears. Good score: 2.5 seconds or less.</p>
<p class="text-gray-300 leading-relaxed mb-4">Interaction to Next Paint (INP): how quickly the page reacts when you tap or click. Good score: 200 milliseconds or less.</p>
<p class="text-gray-300 leading-relaxed mb-4">Cumulative Layout Shift (CLS): whether things jump around while loading. Good score: 0.1 or less.</p>
<p class="text-gray-300 leading-relaxed mb-4">These targets are measured for most of your real visitors, not only one test. Google may update them, so please check the latest numbers on web.dev before you publish.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to test your website speed in 3 minutes</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Open PageSpeed Insights (a free Google tool) and paste your web address.</li>
<li>Look at the mobile result first, not only the desktop one.</li>
<li>Read the list under &quot;Opportunities&quot; or &quot;Diagnostics&quot;. It tells you in plain words what is slowing the page.</li>
</ol>
<p class="text-gray-300 leading-relaxed mb-4">Test your home page, your most important service or product page, and your contact or checkout page.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">8 simple ways to make a website faster</h2>
<ol class="list-decimal pl-6 space-y-2 mb-6 text-gray-300">
<li>Make images smaller. Big photos are the most common cause of slow pages. Resize them to the size you actually show, and use modern formats such as WebP.</li>
<li>Load images only when needed. Images further down the page can wait until the visitor scrolls (called lazy loading).</li>
<li>Use good hosting. Very cheap hosting can be slow when many people visit. Choose a server that suits your traffic, ideally one close to your customers.</li>
<li>Remove plugins and scripts you do not use. Every extra chat widget, tracking script, or plugin adds weight.</li>
<li>Use caching. This lets repeat visitors see pages faster, because the site does not rebuild everything each time.</li>
<li>Use a CDN. A content delivery network keeps copies of your files in many places, so they reach visitors sooner.</li>
<li>Keep fonts and videos light. Use one or two fonts. Do not auto-play heavy videos on your home page.</li>
<li>Keep the code clean. A developer can remove unused code and make sure the important content loads first.</li>
</ol>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common mistakes</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Testing only on a fast office Wi-Fi and a new laptop. Always test on a mid-range phone with mobile data.</li>
<li>Uploading photos straight from a phone camera without making them smaller.</li>
<li>Adding many plugins &quot;just in case&quot;.</li>
<li>Chasing a perfect 100 score. A good real experience matters more than a perfect number.</li>
<li>Fixing speed once and never checking again. New images and new plugins slow the site over time.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Quick checklist</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Mobile score checked in PageSpeed Insights.</li>
<li>Images resized and compressed.</li>
<li>Unused plugins and scripts removed.</li>
<li>Caching switched on.</li>
<li>Hosting suits your traffic.</li>
<li>Checkout or enquiry form tested on a phone.</li>
<li>Speed checked again every few months.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Common questions</h2>
<p class="text-gray-300 leading-relaxed mb-4">What is a good website loading time? There is no single number, but pages that show their main content within about 2.5 seconds on mobile are considered good by Google's measure (LCP).</p>
<p class="text-gray-300 leading-relaxed mb-4">Does website speed affect Google ranking? Yes, a little. It is one of many signals, and relevant content matters more. But a very slow site can lose visitors even if it ranks well.</p>
<p class="text-gray-300 leading-relaxed mb-4">Will a faster website definitely increase my sales? Not guaranteed. Speed removes a barrier. Your product, price, and trust signals still decide whether people buy.</p>
<p class="text-gray-300 leading-relaxed mb-4">How much does it cost to speed up a website? It depends on the problem. Resizing images and removing extra plugins is quick. Rebuilding a heavy old site takes longer. Ask for a written quote after the site is checked.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Want us to check your website speed?</h2>
<p class="text-gray-300 leading-relaxed mb-4">If your site feels slow, send us the address. We will test it, tell you what is slowing it down, and explain what to fix first. The Vanurtech Media team is in Bhubaneswar. You can call us or book a free consultation.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Source</h2>
<p class="text-gray-300 leading-relaxed mb-4">Milliseconds Make Millions, a study by Deloitte for Google, published on web.dev. Core Web Vitals targets are described on web.dev as well. Please re-check both pages before you publish.</p>`,
                "tags": ["website speed and sales", "fast loading website", "website loading speed", "how to make a website faster", "page speed and conversions"],
                "coverImage": "/images/blogs/website-speed-and-sales-hero.png",
                "coverImageAlt": "Laptop dashboard showing 98% page speed and sales growth chart with shopping cart",
                "readingTime": 5,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "website-speed-and-sales",
                "seoTitle": "Website Speed and Sales: Why a Fast Website Earns More",
                "seoDescription": "Does a faster website really bring more sales? See what a Google and Deloitte study found, how to test your speed, and 8 simple ways to make your site faster.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16311",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "AI Chatbots for Business: Better Customer Support and More Leads",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">AI chatbots for business help you answer customers quickly, even when your team is busy or your office is closed. When visitors cannot find information on your website, they may leave and contact another company.</p>
<p class="text-gray-300 leading-relaxed mb-4">In this guide, you will learn what an AI chatbot is, how it improves customer support and lead generation, and what to check before building one.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What Is an AI Chatbot?</h2>
<p class="text-gray-300 leading-relaxed mb-4">An AI chatbot is a digital assistant that talks with users through text or voice. It answers questions using its training, your business information and connected systems. For example, a website visitor can ask about pricing, services or working hours and get an answer without waiting for a staff member.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How AI Chatbots Help Businesses</h2>
<h3 class="text-xl font-semibold mt-4 mb-2">24/7 customer support</h3>
<p class="text-gray-300 leading-relaxed mb-4">Customers often visit outside business hours. A chatbot can answer common questions at any time.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Faster responses</h3>
<p class="text-gray-300 leading-relaxed mb-4">Frequently asked questions get an immediate reply, which improves the customer experience.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Lead generation</h3>
<p class="text-gray-300 leading-relaxed mb-4">A chatbot can collect a visitor’s name, phone number, email and requirement. With proper integration, these inquiries go to your team or CRM software for follow-up.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Less repetitive work</h3>
<p class="text-gray-300 leading-relaxed mb-4">The chatbot handles routine questions, so employees can focus on more important tasks. This is one part of business automation.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Where Can Businesses Use AI Chatbots?</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Healthcare: answer basic questions about appointments and services.</li>
<li>Education: share course details, admission information and schedules.</li>
<li>Real estate: collect property requirements and inquiries.</li>
<li>E-commerce: help customers find products and understand order information.</li>
<li>Travel: answer questions about bookings and packages.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">Whether your business is in Bhubaneswar, Cuttack or elsewhere in India, design the chatbot around the questions your own customers ask.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">AI Chatbots and Human Support</h2>
<p class="text-gray-300 leading-relaxed mb-4">Chatbots cannot replace people in every situation. Complex complaints, sensitive information and special requests may need human help, so always give customers an easy way to reach your support team.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What to Consider Before Developing an AI Chatbot</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>The main purpose of the chatbot.</li>
<li>Common customer questions.</li>
<li>Website and CRM integration.</li>
<li>Data privacy and security.</li>
<li>Human support options.</li>
<li>Regular testing and improvement.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Conclusion</h2>
<p class="text-gray-300 leading-relaxed mb-4">AI chatbots help businesses reply faster, handle repetitive inquiries and collect leads. The best results come when AI and human support work together.</p>
<div class="bg-purple-900/20 p-6 rounded-xl mt-12">
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Want help with customer communication?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Want to improve your customer communication with AI? Explore our <a href="/ai-business-automation-india" class="text-purple-400 hover:text-purple-300 underline">AI business automation services</a> or <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">contact Vanurtech Media</a> to discuss your requirements.</p>
</div>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Frequently Asked Questions</h2>
<h3 class="text-xl font-semibold mt-4 mb-2">What is an AI chatbot?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Software that uses artificial intelligence to communicate with users and answer questions automatically.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Can AI chatbots generate business leads?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. They can collect visitor details and requirements and send them to your sales team.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Are AI chatbots available 24/7?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. A properly configured chatbot can respond to common questions at any time.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Can a chatbot connect with CRM software?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. With a suitable integration, chatbot inquiries can be transferred to a CRM.</p>`,
                "tags": ["AI chatbots for business", "AI chatbot development", "customer support automation", "AI chatbots for lead generation"],
                "coverImage": "/images/blogs/Branded%20Purple%20Chatbot%20Workspace.png",
                "coverImageAlt": "Laptop showing an AI chatbot answering customer questions",
                "readingTime": 5,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "ai-chatbots-for-business",
                "seoTitle": "AI Chatbots for Business: Support & More Leads",
                "seoDescription": "Learn how AI chatbots for business improve customer support, answer questions faster, capture leads and save your team time.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16312",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "How to Rank Your Business on Google Maps: A Simple Guide",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">A practical local SEO guide to helping nearby customers find your business.</p>
<p class="text-gray-300 leading-relaxed mb-4">Think about the last time you searched online for a service near you. You probably looked at the map, checked a few nearby options and paid attention to the businesses that seemed trustworthy. Your customers often do the same. That is why showing up clearly on Google Maps can make a real difference to a local business.</p>
<p class="text-gray-300 leading-relaxed mb-4">There is no instant trick that guarantees the top position. A better approach is to keep your business information accurate, make your profile useful and build a good experience for customers. Here are the steps that can help you improve your local visibility.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What influences Google Maps rankings?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Google considers several signals when deciding which local businesses to show. Three important factors are:</p>
<p class="text-gray-300 leading-relaxed mb-4">Relevance: Does your business profile match what the person is searching for?</p>
<p class="text-gray-300 leading-relaxed mb-4">Distance: How close is your business to the person searching, or to the location they entered?</p>
<p class="text-gray-300 leading-relaxed mb-4">Prominence: How established and well-known does your business appear? Reviews and mentions from other websites can contribute to this picture.</p>
<p class="text-gray-300 leading-relaxed mb-4">These factors are not a formula you can control completely. Be cautious of anyone who promises a guaranteed number-one position on Google Maps.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">1. Claim and verify your Google Business Profile</h2>
<p class="text-gray-300 leading-relaxed mb-4">First, search for your business on Google. A profile may already exist, so check before creating another one. If you find the right profile, claim it and complete Google's verification process. If you need to create a new profile, use your genuine business details. It may take some time for updates to appear across Google.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">2. Fill in the business information</h2>
<p class="text-gray-300 leading-relaxed mb-4">Give customers the details they need before they contact or visit you. Add your correct business name, address or service area, phone number, website, opening hours and services. Write a short description that explains what you offer. Keep special and holiday hours up to date, too. Use your real business name rather than adding extra search keywords to it.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">3. Select the most suitable category</h2>
<p class="text-gray-300 leading-relaxed mb-4">Your primary category should describe what your business mainly does. Choose the closest accurate option rather than a broad category that says very little. You can add other categories when they genuinely describe services your business provides. Avoid selecting categories just because they seem popular.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">4. Add genuine photos</h2>
<p class="text-gray-300 leading-relaxed mb-4">Photos help people understand what to expect. Add clear pictures of your premises, team, products, completed work or the services you provide. Recent photos taken by your team are often a useful place to start. Keep them relevant and make sure they represent your business honestly.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">5. Encourage honest customer reviews</h2>
<p class="text-gray-300 leading-relaxed mb-4">A simple follow-up message can remind a satisfied customer to leave a review. You can share your review link or display a QR code at your location. Take time to reply to reviews, including critical ones. Thank customers for their feedback and respond calmly and helpfully. Do not buy reviews or offer rewards in exchange for them.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">6. Make sure your website supports your profile</h2>
<p class="text-gray-300 leading-relaxed mb-4">Your website should show consistent business details, especially your name, address and phone number. Explain your main services on clear, useful pages and mention the areas you serve where it makes sense. Also check that the site works well on mobile phones and loads without unnecessary delays. A helpful website gives visitors more information after they find your profile.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">7. Build local mentions</h2>
<p class="text-gray-300 leading-relaxed mb-4">Make sure your business is listed accurately in relevant, trusted directories. Where appropriate, look for genuine opportunities to be mentioned by local business groups, associations, partners or news websites. Focus on relevant sources and accurate information rather than collecting large numbers of low-quality links.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">8. Review your performance</h2>
<p class="text-gray-300 leading-relaxed mb-4">Check the performance information available in your Google Business Profile. Look at the customer actions it reports, such as calls, website visits and requests for directions. Review the results over time and use them to spot areas that may need attention. For example, you may need clearer service information, updated photos or more complete opening hours.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Mistakes worth avoiding</h2>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Creating more than one profile for the same business when a duplicate is not needed.</li>
<li>Using an address that does not represent the real business location or an eligible service area.</li>
<li>Displaying different phone numbers or business details across websites and directories.</li>
<li>Leaving customer reviews and questions unanswered.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How long does it take to improve your ranking?</h2>
<p class="text-gray-300 leading-relaxed mb-4">There is no fixed timeline for appearing more prominently on Google Maps. Results can vary with the location, competition and the quality and completeness of your business information. Keep your profile accurate and review its performance regularly rather than expecting an overnight change.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Frequently asked questions</h2>
<h3 class="text-xl font-semibold mt-4 mb-2">Is Google Business Profile free?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. Creating and managing a Google Business Profile is free.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">How long does it take to rank on Google Maps?</h3>
<p class="text-gray-300 leading-relaxed mb-4">There is no guaranteed timeframe. It depends on factors such as your location, local competition and profile quality.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Can my business appear on Google Maps without a website?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. A business can have a Google Business Profile without a website, although a useful website can provide extra information and support your online presence.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Keep improving, one step at a time</h2>
<p class="text-gray-300 leading-relaxed mb-4">Better Google Maps visibility is usually the result of steady, accurate work—not a one-time change. Keep your business details current, share genuine photos, ask for honest feedback and make your website helpful to local customers. Small improvements, maintained consistently, can make it easier for people nearby to discover and understand your business.</p>
<div class="bg-purple-900/20 p-6 rounded-xl mt-12">
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Need help with your website or local SEO?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Need help with your website or local SEO? <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">Get in touch with Vanurtech Media</a> to discuss your business goals.</p>
</div>`,
                "tags": ["how to rank your business on Google Maps", "Google Business Profile optimization", "local SEO in Bhubaneswar"],
                "coverImage": "/images/blogs/Neon%20Google%20Maps%20Workspace%20Scene.png",
                "coverImageAlt": "Phone showing a local business on Google Maps",
                "readingTime": 7,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "rank-business-on-google-maps",
                "seoTitle": "How to Rank Your Business on Google Maps",
                "seoDescription": "Learn how to improve your Google Maps visibility with practical tips for your business profile, photos, reviews, website and local presence.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            },
            {
                "_id": "69fb1aa530911d7327b16313",
                "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
                "title": "7 Signs Your Business Needs a CRM",
                "content": `<p class="text-gray-300 leading-relaxed mb-4">Running a business means juggling customers, chasing leads, tracking sales and keeping relationships alive. When you handle all of that through spreadsheets, notebooks or WhatsApp chats, things get messy fast.</p>
<p class="text-gray-300 leading-relaxed mb-4">That is where a CRM (Customer Relationship Management) system comes in. It keeps customer details, sales activity and follow-ups in one place.</p>
<p class="text-gray-300 leading-relaxed mb-4">How do you know when your business needs one? Here are seven common signs your business needs a CRM.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">1. You Are Losing Track of Customer Details</h2>
<p class="text-gray-300 leading-relaxed mb-4">Do you store customer details in spreadsheets, notebooks or phone contacts?</p>
<p class="text-gray-300 leading-relaxed mb-4">When details are spread across places, finding the right information when you need it becomes hard. A CRM keeps customer names, phone numbers, email addresses, enquiry details and past conversations in one system.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">2. You Forget to Follow Up with Leads</h2>
<p class="text-gray-300 leading-relaxed mb-4">Not every customer decides after the first call. Some need information or more time before they buy.</p>
<p class="text-gray-300 leading-relaxed mb-4">If your team forgets to follow up, you may lose customers. A CRM helps you set follow-up reminders and see which leads need attention.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">3. Your Sales Team Has Trouble Managing Leads</h2>
<p class="text-gray-300 leading-relaxed mb-4">When several employees handle customer enquiries, it gets confusing to know who is responsible for each lead.</p>
<p class="text-gray-300 leading-relaxed mb-4">A CRM lets businesses assign leads to team members, check progress and keep an eye on sales activity. This makes the sales process more organized.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">4. You Cannot Easily Track Your Sales Performance</h2>
<p class="text-gray-300 leading-relaxed mb-4">Do you know how many enquiries your business gets every month? How many turn into paying customers?</p>
<p class="text-gray-300 leading-relaxed mb-4">Without records, understanding sales performance is hard. A CRM dashboard can help you track leads, sales activity, conversions and team performance.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">5. Customer Communication Is Not Organized</h2>
<p class="text-gray-300 leading-relaxed mb-4">Customer conversations may happen over phone calls, emails, WhatsApp and other channels.</p>
<p class="text-gray-300 leading-relaxed mb-4">When these talks are not recorded properly, your team may miss details. A CRM helps keep a record of customer interactions so your team can understand past conversations and give better support.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">6. Your Business Is Growing, but Manual Work Is Increasing</h2>
<p class="text-gray-300 leading-relaxed mb-4">As your business grows, the number of customers, enquiries and daily tasks goes up too.</p>
<p class="text-gray-300 leading-relaxed mb-4">Doing everything by hand takes time and raises the chance of mistakes. A CRM can help automate tasks such as follow-up reminders, lead assignments and customer updates, depending on its features.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">7. You Want to Improve Customer Relationships</h2>
<p class="text-gray-300 leading-relaxed mb-4">Customer relationships matter for long-term business growth.</p>
<p class="text-gray-300 leading-relaxed mb-4">When your team understands customer needs, past interactions and pending requests, it becomes easier to give timely and relevant support. A CRM helps your business keep customer records and build stronger relationships.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">What Are the Benefits of Using a CRM?</h2>
<p class="text-gray-300 leading-relaxed mb-4">A CRM system can help your business:</p>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Manage all customer information in one place.</li>
<li>Track enquiries and sales opportunities.</li>
<li>Reduce missed follow-ups.</li>
<li>Improve team coordination.</li>
<li>Monitor sales performance.</li>
<li>Save time through automation.</li>
<li>Build stronger customer relationships.</li>
</ul>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">How to Choose the Right CRM for Your Business</h2>
<p class="text-gray-300 leading-relaxed mb-4">Before picking a CRM, think about your business requirements. Look for a system that offers:</p>
<ul class="list-disc pl-6 space-y-2 mb-6 text-gray-300">
<li>Easy-to-use customer management.</li>
<li>Lead tracking and follow-up reminders.</li>
<li>Sales reports and dashboards.</li>
<li>Employee access and role management.</li>
<li>Integration with the tools your business already uses.</li>
<li>Custom features that match your workflow.</li>
</ul>
<p class="text-gray-300 leading-relaxed mb-4">A CRM should solve your business problems, not make daily work more complicated.</p>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Final Thoughts</h2>
<p class="text-gray-300 leading-relaxed mb-4">If your business is losing leads, missing follow-ups or struggling to manage customer information, it may be time to consider a CRM system.</p>
<p class="text-gray-300 leading-relaxed mb-4">The right CRM can make customer management easier, improve sales coordination and help your business grow in an organized way.</p>
<div class="bg-purple-900/20 p-6 rounded-xl mt-12">
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Looking for a CRM solution for your business?</h2>
<p class="text-gray-300 leading-relaxed mb-4">At Vanurtech Media, we help businesses explore custom software and CRM development solutions based on their requirements. See our <a href="/crm-development-company-india" class="text-purple-400 hover:text-purple-300 underline">CRM development services</a> or <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">contact us</a>.</p>
</div>
<h2 class="text-2xl font-bold mt-8 mb-4 text-purple-400">Frequently Asked Questions (FAQs)</h2>
<h3 class="text-xl font-semibold mt-4 mb-2">What is a CRM system?</h3>
<p class="text-gray-300 leading-relaxed mb-4">A CRM system is software that helps businesses manage customer information, enquiries, sales activities and communication.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Is CRM useful for small businesses?</h3>
<p class="text-gray-300 leading-relaxed mb-4">Yes. Small businesses can use CRM software to organize leads, manage follow-ups and maintain customer records.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Can a CRM help increase sales?</h3>
<p class="text-gray-300 leading-relaxed mb-4">A CRM can support sales growth by helping teams track leads, follow up on time and manage sales opportunities.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">Is custom CRM software better than ready-made CRM software?</h3>
<p class="text-gray-300 leading-relaxed mb-4">It depends on your requirements. Custom CRM software can be developed around your business workflow, while ready-made CRM software provides existing features.</p>
<h3 class="text-xl font-semibold mt-4 mb-2">When should a business start using CRM software?</h3>
<p class="text-gray-300 leading-relaxed mb-4">A business should consider CRM when managing customer details, tracking leads or following up manually becomes difficult.</p>`,
                "tags": ["signs your business needs a CRM", "business needs CRM", "custom CRM software", "CRM for small business"],
                "coverImage": "/images/blogs/Purple%20CRM%20Workspace%20with%20Neon%20Icons.png",
                "coverImageAlt": "7 signs your business needs a CRM, with a CRM dashboard on a laptop",
                "readingTime": 6,
                "status": "published",
                "author": {"_id": "699d34062df6bae0c65b58c9", "name": "Vanurtech Media", "email": "vanurtechmediaofficial@gmail.com"},
                "slug": "signs-your-business-needs-crm",
                "seoTitle": "7 Signs Your Business Needs a CRM",
                "seoDescription": "Losing leads or missing follow-ups? Check these 7 signs your business needs a CRM and learn how to choose the right one.",
                "publishedAt": "2026-12-18T06:00:00.000Z",
                "createdAt": "2026-12-18T06:00:00.000Z",
                "updatedAt": "2026-12-18T06:00:00.000Z",
                "__v": 0
            }
        ],
        "pagination": {
            "currentPage": 1,
            "totalPages": 1,
            "totalBlogs": 9,
            "hasNext": false,
            "hasPrev": false
        }
    }
};

export default blogDataJSON;
