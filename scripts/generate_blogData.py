"""Generate src/data/blogData.ts from extracted Word JSON."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACT = ROOT / "scripts" / "blog_extract"
OUT = ROOT / "src" / "data" / "blogData.ts"

H2 = 'class="text-2xl font-bold mt-8 mb-4 text-purple-400"'
H3 = 'class="text-xl font-semibold mt-4 mb-2"'
P = 'class="text-gray-300 leading-relaxed mb-4"'
UL = 'class="list-disc pl-6 space-y-2 mb-6 text-gray-300"'
OL = 'class="list-decimal pl-6 space-y-2 mb-6 text-gray-300"'
CTA = 'class="bg-purple-900/20 p-6 rounded-xl mt-12"'


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def linkify(text: str) -> str:
    text = esc(text)
    text = re.sub(
        r"(?i)\bseo services\b",
        '<a href="/seo-services-india" class="text-purple-400 hover:text-purple-300 underline">SEO services</a>',
        text,
    )
    if "website development" in text.lower():
        text = re.sub(
            r"(?i)website development(?: services)?",
            '<a href="/website-development-company-india" class="text-purple-400 hover:text-purple-300 underline">website development</a>',
            text,
            count=1,
        )
    # Generic path mentions in developer notes already stripped
    text = re.sub(
        r"(?i)\bAI business automation services\b",
        '<a href="/ai-business-automation-india" class="text-purple-400 hover:text-purple-300 underline">AI business automation services</a>',
        text,
    )
    text = re.sub(
        r"(?i)\bCRM development services\b",
        '<a href="/crm-development-company-india" class="text-purple-400 hover:text-purple-300 underline">CRM development services</a>',
        text,
    )
    text = re.sub(
        r"(?i)contact Vanurtech Media",
        '<a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">contact Vanurtech Media</a>',
        text,
        count=1,
    )
    text = re.sub(
        r"(?i)Get in touch with Vanurtech Media",
        '<a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">Get in touch with Vanurtech Media</a>',
        text,
        count=1,
    )
    text = re.sub(
        r"(?i)or contact us\.",
        'or <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">contact us</a>.',
        text,
        count=1,
    )
    for path, label in [
        ("/website-development-company-india", "website development services"),
        ("/contact", "free consultation"),
        ("/seo-services-india", "SEO services"),
        ("/ai-business-automation-india", "business automation"),
    ]:
        text = text.replace(
            f"{path} (anchor: {label})",
            f'<a href="{path}" class="text-purple-400 hover:text-purple-300 underline">{label}</a>',
        )
        if path in text and "<a " not in text:
            text = text.replace(
                path,
                f'<a href="{path}" class="text-purple-400 hover:text-purple-300 underline">{label}</a>',
                1,
            )
    return text


def parse_meta(paras: list[dict]) -> dict:
    meta: dict[str, str] = {}
    i = 0
    while i < len(paras):
        t = paras[i]["text"]
        if t == "FULL BLOG CONTENT":
            break
        if t in {
            "Byline / Date",
            "Suggested URL",
            "Meta title",
            "Meta description",
            "Main keyword",
            "Related keywords",
            "Hero image",
            "Alt text",
            "Internal links",
            "Fact check",
        }:
            key = t
            if i + 1 < len(paras):
                meta[key] = paras[i + 1]["text"]
                i += 2
                continue
        i += 1
    title = next((p["text"] for p in paras if p.get("style") == "Title"), "")
    slug_path = meta.get("Suggested URL", "/blog/post")
    slug = slug_path.rstrip("/").split("/")[-1]
    byline = meta.get("Byline / Date", "")
    m = re.search(r"(\d+)\s*min read", byline)
    reading_time = int(m.group(1)) if m else 5
    tags = [t.strip() for t in meta.get("Related keywords", "").split(";") if t.strip()]
    if meta.get("Main keyword"):
        tags = [meta["Main keyword"]] + tags
    tags = tags[:6]
    return {
        "title": title,
        "slug": slug,
        "metaTitle": meta.get("Meta title", title),
        "metaDescription": meta.get("Meta description", ""),
        "coverImage": f"/images/blogs/{meta.get('Hero image', '')}",
        "coverAlt": meta.get("Alt text", title),
        "readingTime": reading_time,
        "tags": tags,
        "publishedAt": "2026-12-18T06:00:00.000Z",
    }


def paras_to_html(paras: list[dict], start_heading: str = "FULL BLOG CONTENT") -> str:
    html: list[str] = []
    in_content = False
    in_ul = False
    in_ol = False

    def close_lists():
        nonlocal in_ul, in_ol
        if in_ul:
            html.append("</ul>")
            in_ul = False
        if in_ol:
            html.append("</ol>")
            in_ol = False

    for p in paras:
        text = p["text"].strip()
        style = p.get("style") or ""

        if text == start_heading:
            in_content = True
            continue
        if not in_content:
            continue
        if text in {"DEVELOPER CHECKLIST", "HERO IMAGE", "SEO DETAILS FOR DEVELOPER"}:
            break
        if text.startswith("IMPORTANT:") or text.startswith("Developer note:"):
            continue
        if text.startswith("[Add one real example"):
            continue
        if not text:
            continue

        if style == "Heading2":
            close_lists()
            if text.lower() in {
                "talk to us",
                "want help with customer communication?",
                "need help with your website or local seo?",
                "looking for a crm solution for your business?",
            }:
                html.append(f'<div {CTA}>')
            html.append(f'<h2 {H2}>{esc(text)}</h2>')
            continue
        if style == "Heading3":
            close_lists()
            html.append(f'<h3 {H3}>{esc(text)}</h3>')
            continue

        if style == "ListBullet":
            if not in_ul:
                close_lists()
                in_ul = True
                html.append(f"<ul {UL}>")
            html.append(f"<li>{linkify(text)}</li>")
            continue
        if style == "ListNumber":
            if not in_ol:
                close_lists()
                in_ol = True
                html.append(f"<ol {OL}>")
            html.append(f"<li>{linkify(text)}</li>")
            continue

        close_lists()
        body = linkify(text)
        if "talk to us" in [h.lower() for h in []]:
            pass
        html.append(f"<p {P}>{body}</p>")

    close_lists()
    # Close CTA div if opened
    joined = "\n".join(html)
    if '<div class="bg-purple-900/20' in joined and joined.count("</div>") < joined.count('<div class="bg-purple-900/20'):
        joined += "\n</div>"
    return joined


BLOG1_HTML = f"""
<p {P}>You launched your website, shared the link, and waited. Then you searched your business name on Google—and nothing showed up. Your site is live, but Google does not seem to know it exists.</p>
<p {P}>That is more common than you think. Indexing problems usually have a clear cause, and most fixes are simple once you know what to check. This guide walks through seven real reasons a website does not show on Google, and what to do for each one.</p>
<h2 {H2}>Introduction</h2>
<p {P}>Being online is not the same as being in Google search. Google must discover your pages, crawl them, and store them in its index before they can appear when people search. If any step fails, your site can stay invisible even though it works fine in the browser.</p>
<h2 {H2}>1. First check: site:yourdomain.com</h2>
<p {P}>Open Google and search <strong>site:yourdomain.com</strong> (use your real domain). This shows pages Google has indexed from your site. Zero results means Google has little or nothing stored for you yet—but it is only a quick check, not a full report. For details, use Google Search Console.</p>
<h2 {H2}>2. Your website is new</h2>
<p {P}>New sites need time. Google’s crawlers discover billions of pages; a brand-new domain may take days or weeks to appear. Speed things up by verifying your site in <strong>Google Search Console</strong>, submitting your XML sitemap, and requesting indexing for your home page and main service pages.</p>
<h2 {H2}>3. A noindex tag was left on after development</h2>
<p {P}>Developers often block search engines while a site is in staging. A <strong>noindex</strong> meta tag or header tells Google not to list the page. Ask your developer to view page source and search for “noindex”. Remove it on every page you want in search before you go live.</p>
<h2 {H2}>4. robots.txt is blocking Google</h2>
<p {P}>The <strong>robots.txt</strong> file at your domain root tells crawlers what they may fetch. A line like <code>Disallow: /</code> blocks the whole site. Check <code>https://yourdomain.com/robots.txt</code> and fix rules carefully—this file is powerful.</p>
<h2 {H2}>5. Google cannot find your pages</h2>
<p {P}>Google needs links to discover URLs. A single home page with no internal links to other pages makes discovery slow. Add clear navigation, link important pages from the home page, and keep an XML sitemap listed in Search Console and robots.txt.</p>
<h2 {H2}>6. Crawled – currently not indexed</h2>
<p {P}>Search Console sometimes shows “Crawled – currently not indexed”. Google visited the page but chose not to store it—often because content is thin, duplicate, or not useful enough. Improve the page with original, helpful text and internal links instead of requesting indexing again and again.</p>
<h2 {H2}>7. JavaScript-rendered content</h2>
<p {P}>If important text loads only after heavy JavaScript runs, Google may miss it. Important content should be in the HTML or reliably rendered. Ask your developer to test with Search Console’s URL inspection and “View crawled page”.</p>
<h2 {H2}>Domain, canonical, and security checks</h2>
<p {P}>Use one primary domain (for example <strong>www</strong> or non-www), set correct <strong>canonical</strong> URLs, fix redirect chains, and serve the site over <strong>HTTPS</strong>. Mixed security warnings push visitors and search engines away.</p>
<h2 {H2}>Local businesses in Odisha</h2>
<p {P}>If you serve Bhubaneswar, Cuttack, or other Odisha cities, say so clearly on your site—on the home page, contact page, and service pages. Add your business to Google Business Profile, keep name, address, and phone consistent, and link from your website. Combine that with solid <a href="/seo-services-india" class="text-purple-400 hover:text-purple-300 underline">SEO services</a> for better local visibility.</p>
<h2 {H2}>10-minute checklist</h2>
<ul {UL}>
<li>Verify site in Google Search Console</li>
<li>Submit XML sitemap and confirm it is read without errors</li>
<li>Review robots.txt and remove accidental blocks</li>
<li>Check for noindex on live pages</li>
<li>Confirm canonical tags point to the correct URL</li>
<li>Link key pages from the home page and main menu</li>
<li>Make sure important content is visible without relying only on JavaScript</li>
</ul>
<h2 {H2}>How long until a website appears on Google?</h2>
<p {P}>There is no fixed date. Some pages appear in a few days; others take longer. Focus on technical basics and useful content rather than shortcuts. Rankings come after indexing, and they depend on competition and quality.</p>
<h2 {H2}>Common questions</h2>
<p {P}><strong>Do I need to pay Google to appear in search?</strong> No. Organic listings are free; you only pay if you run ads.</p>
<p {P}><strong>I submitted my sitemap. Why am I still not visible?</strong> Submission does not guarantee indexing. Fix blocking issues and strengthen page content.</p>
<p {P}><strong>Should I keep requesting indexing every day?</strong> No. Repeated requests do not help if the underlying problem is still there.</p>
<div {CTA}>
<h2 {H2}>Talk to us</h2>
<p {P}>Not sure which step is blocking your site? Vanurtech Media can audit indexing, sitemaps, and on-page SEO and tell you what to fix first. <a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">Book a free consultation</a> with our Bhubaneswar team.</p>
</div>
"""


def build_blog(num: int, _id: str, html_override: str | None = None) -> dict:
    data = json.loads((EXTRACT / f"blog{num}.json").read_text(encoding="utf-8"))
    meta = parse_meta(data)
    content_html = html_override if html_override else paras_to_html(data)
    content_html = content_html.strip()
    if "Talk to us" in content_html:
        cta_block = content_html.split("Talk to us", 1)[-1]
        if "/contact" not in cta_block:
            content_html += (
                f'\n<p {P}><a href="/contact" class="text-purple-400 hover:text-purple-300 underline font-semibold">'
                "Book a free consultation</a> with our team.</p>\n</div>"
            )
        elif "</div>\n<p " in content_html and "Book a free consultation" in content_html:
            # Keep contact CTA inside the purple callout box
            content_html = content_html.replace(
                "</div>\n<p ",
                "<p ",
                1,
            )
            if not content_html.rstrip().endswith("</div>"):
                content_html += "\n</div>"

    return {
        "_id": _id,
        "category": {"_id": "69997d6438a505ae18d76f84", "name": "Article"},
        "title": meta["title"],
        "content": content_html,
        "tags": meta["tags"],
        "coverImage": meta["coverImage"],
        "coverImageAlt": meta["coverAlt"],
        "readingTime": meta["readingTime"],
        "status": "published",
        "author": {
            "_id": "699d34062df6bae0c65b58c9",
            "name": "Vanurtech Media",
            "email": "vanurtechmediaofficial@gmail.com",
        },
        "slug": meta["slug"],
        "publishedAt": meta["publishedAt"],
        "createdAt": meta["publishedAt"],
        "updatedAt": meta["publishedAt"],
        "__v": 0,
        "seoTitle": meta["metaTitle"],
        "seoDescription": meta["metaDescription"],
    }


def main():
    def emit_blog(b: dict, content: str):
        tags = json.dumps(b["tags"], ensure_ascii=False)
        author = json.dumps(b["author"], ensure_ascii=False)
        cat = json.dumps(b["category"], ensure_ascii=False)
        return f"""            {{
                "_id": "{b["_id"]}",
                "category": {cat},
                "title": {json.dumps(b["title"], ensure_ascii=False)},
                "content": `{content}`,
                "tags": {tags},
                "coverImage": {json.dumps(b["coverImage"])},
                "coverImageAlt": {json.dumps(b.get("coverImageAlt", b["title"]), ensure_ascii=False)},
                "readingTime": {b["readingTime"]},
                "status": "published",
                "author": {author},
                "slug": {json.dumps(b["slug"])},
                "seoTitle": {json.dumps(b.get("seoTitle", b["title"]), ensure_ascii=False)},
                "seoDescription": {json.dumps(b.get("seoDescription", ""), ensure_ascii=False)},
                "publishedAt": "{b["publishedAt"]}",
                "createdAt": "{b["publishedAt"]}",
                "updatedAt": "{b["publishedAt"]}",
                "__v": 0
            }}"""

    built = [
        build_blog(1, "69fb1aa530911d7327b16305", BLOG1_HTML),
        build_blog(2, "69fb1aa530911d7327b16306"),
        build_blog(3, "69fb1aa530911d7327b16307"),
        build_blog(4, "69fb1aa530911d7327b16308"),
        build_blog(5, "69fb1aa530911d7327b16309"),
        build_blog(6, "69fb1aa530911d7327b16310"),
        build_blog(7, "69fb1aa530911d7327b16311"),
        build_blog(8, "69fb1aa530911d7327b16312"),
        build_blog(9, "69fb1aa530911d7327b16313"),
    ]

    blog_blocks = []
    for b in built:
        c = b.pop("content")
        blog_blocks.append(emit_blog(b, c))

    ts = (
        "const blogDataJSON = {\n"
        '    "success": true,\n'
        '    "statusCode": 200,\n'
        '    "message": "Blogs fetched successfully",\n'
        '    "result": {\n'
        '        "blogs": [\n'
        + ",\n".join(blog_blocks)
        + "\n        ],\n"
        '        "pagination": {\n'
        '            "currentPage": 1,\n'
        '            "totalPages": 1,\n'
        '            "totalBlogs": 9,\n'
        '            "hasNext": false,\n'
        '            "hasPrev": false\n'
        "        }\n"
        "    }\n"
        "};\n\nexport default blogDataJSON;\n"
    )
    OUT.write_text(ts, encoding="utf-8")
    print("Wrote", OUT, "with", len(built), "blogs")


if __name__ == "__main__":
    main()