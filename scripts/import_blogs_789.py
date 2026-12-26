"""One-time: create blog7–9 extract JSON and append to generate_blogData."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACT = ROOT / "scripts" / "blog_extract"


def para(text: str, style: str = "") -> dict:
    return {"style": style, "text": text, "bold": False, "list": None}


def meta_block(
    num: int,
    title: str,
    url: str,
    meta_title: str,
    meta_desc: str,
    main_kw: str,
    related: str,
    hero: str,
    alt: str,
    mins: int,
) -> list[dict]:
    return [
        para(f"VANURTECH MEDIA — BLOG {num}", ""),
        para(title, "Title"),
        para("SEO DETAILS FOR DEVELOPER", "Heading1"),
        para("Byline / Date"),
        para(f"By Vanurtech Media | Updated December 2026 | {mins} min read"),
        para("Suggested URL"),
        para(url),
        para("Meta title"),
        para(meta_title),
        para("Meta description"),
        para(meta_desc),
        para("Main keyword"),
        para(main_kw),
        para("Related keywords"),
        para(related),
        para("Hero image"),
        para(hero),
        para("Alt text"),
        para(alt),
        para("FULL BLOG CONTENT", "Heading1"),
    ]


def blog7() -> list[dict]:
    return meta_block(
        7,
        "AI Chatbots for Business: Better Customer Support and More Leads",
        "/blog/ai-chatbots-for-business",
        "AI Chatbots for Business: Support & More Leads",
        "Learn how AI chatbots for business improve customer support, answer questions faster, capture leads and save your team time.",
        "AI chatbots for business",
        "AI chatbot development; customer support automation; AI chatbots for lead generation",
        "ai-chatbots-for-business-hero.png",
        "Laptop showing an AI chatbot answering customer questions",
        5,
    ) + [
        para(
            "AI chatbots for business help you answer customers quickly, even when your team is busy or your office is closed. When visitors cannot find information on your website, they may leave and contact another company."
        ),
        para(
            "In this guide, you will learn what an AI chatbot is, how it improves customer support and lead generation, and what to check before building one."
        ),
        para("What Is an AI Chatbot?", "Heading2"),
        para(
            "An AI chatbot is a digital assistant that talks with users through text or voice. It answers questions using its training, your business information and connected systems. For example, a website visitor can ask about pricing, services or working hours and get an answer without waiting for a staff member."
        ),
        para("How AI Chatbots Help Businesses", "Heading2"),
        para("24/7 customer support", "Heading3"),
        para(
            "Customers often visit outside business hours. A chatbot can answer common questions at any time."
        ),
        para("Faster responses", "Heading3"),
        para(
            "Frequently asked questions get an immediate reply, which improves the customer experience."
        ),
        para("Lead generation", "Heading3"),
        para(
            "A chatbot can collect a visitor’s name, phone number, email and requirement. With proper integration, these inquiries go to your team or CRM software for follow-up."
        ),
        para("Less repetitive work", "Heading3"),
        para(
            "The chatbot handles routine questions, so employees can focus on more important tasks. This is one part of business automation."
        ),
        para("Where Can Businesses Use AI Chatbots?", "Heading2"),
        para("Healthcare: answer basic questions about appointments and services.", "ListBullet"),
        para("Education: share course details, admission information and schedules.", "ListBullet"),
        para("Real estate: collect property requirements and inquiries.", "ListBullet"),
        para("E-commerce: help customers find products and understand order information.", "ListBullet"),
        para("Travel: answer questions about bookings and packages.", "ListBullet"),
        para(
            "Whether your business is in Bhubaneswar, Cuttack or elsewhere in India, design the chatbot around the questions your own customers ask."
        ),
        para("AI Chatbots and Human Support", "Heading2"),
        para(
            "Chatbots cannot replace people in every situation. Complex complaints, sensitive information and special requests may need human help, so always give customers an easy way to reach your support team."
        ),
        para("What to Consider Before Developing an AI Chatbot", "Heading2"),
        para("The main purpose of the chatbot.", "ListBullet"),
        para("Common customer questions.", "ListBullet"),
        para("Website and CRM integration.", "ListBullet"),
        para("Data privacy and security.", "ListBullet"),
        para("Human support options.", "ListBullet"),
        para("Regular testing and improvement.", "ListBullet"),
        para("Conclusion", "Heading2"),
        para(
            "AI chatbots help businesses reply faster, handle repetitive inquiries and collect leads. The best results come when AI and human support work together."
        ),
        para("Want help with customer communication?", "Heading2"),
        para(
            "Want to improve your customer communication with AI? Explore our AI business automation services or contact Vanurtech Media to discuss your requirements."
        ),
        para("Frequently Asked Questions", "Heading2"),
        para("What is an AI chatbot?", "Heading3"),
        para(
            "Software that uses artificial intelligence to communicate with users and answer questions automatically."
        ),
        para("Can AI chatbots generate business leads?", "Heading3"),
        para(
            "Yes. They can collect visitor details and requirements and send them to your sales team."
        ),
        para("Are AI chatbots available 24/7?", "Heading3"),
        para(
            "Yes. A properly configured chatbot can respond to common questions at any time."
        ),
        para("Can a chatbot connect with CRM software?", "Heading3"),
        para(
            "Yes. With a suitable integration, chatbot inquiries can be transferred to a CRM."
        ),
    ]


def blog8() -> list[dict]:
    return meta_block(
        8,
        "How to Rank Your Business on Google Maps: A Simple Guide",
        "/blog/rank-business-on-google-maps",
        "How to Rank Your Business on Google Maps",
        "Learn how to improve your Google Maps visibility with practical tips for your business profile, photos, reviews, website and local presence.",
        "how to rank your business on Google Maps",
        "Google Business Profile optimization; local SEO in Bhubaneswar",
        "rank-business-on-google-maps-hero.png",
        "Phone showing a local business on Google Maps",
        7,
    ) + [
        para(
            "A practical local SEO guide to helping nearby customers find your business."
        ),
        para(
            "Think about the last time you searched online for a service near you. You probably looked at the map, checked a few nearby options and paid attention to the businesses that seemed trustworthy. Your customers often do the same. That is why showing up clearly on Google Maps can make a real difference to a local business."
        ),
        para(
            "There is no instant trick that guarantees the top position. A better approach is to keep your business information accurate, make your profile useful and build a good experience for customers. Here are the steps that can help you improve your local visibility."
        ),
        para("What influences Google Maps rankings?", "Heading2"),
        para(
            "Google considers several signals when deciding which local businesses to show. Three important factors are:"
        ),
        para(
            "Relevance: Does your business profile match what the person is searching for?"
        ),
        para(
            "Distance: How close is your business to the person searching, or to the location they entered?"
        ),
        para(
            "Prominence: How established and well-known does your business appear? Reviews and mentions from other websites can contribute to this picture."
        ),
        para(
            "These factors are not a formula you can control completely. Be cautious of anyone who promises a guaranteed number-one position on Google Maps."
        ),
        para("1. Claim and verify your Google Business Profile", "Heading2"),
        para(
            "First, search for your business on Google. A profile may already exist, so check before creating another one. If you find the right profile, claim it and complete Google's verification process. If you need to create a new profile, use your genuine business details. It may take some time for updates to appear across Google."
        ),
        para("2. Fill in the business information", "Heading2"),
        para(
            "Give customers the details they need before they contact or visit you. Add your correct business name, address or service area, phone number, website, opening hours and services. Write a short description that explains what you offer. Keep special and holiday hours up to date, too. Use your real business name rather than adding extra search keywords to it."
        ),
        para("3. Select the most suitable category", "Heading2"),
        para(
            "Your primary category should describe what your business mainly does. Choose the closest accurate option rather than a broad category that says very little. You can add other categories when they genuinely describe services your business provides. Avoid selecting categories just because they seem popular."
        ),
        para("4. Add genuine photos", "Heading2"),
        para(
            "Photos help people understand what to expect. Add clear pictures of your premises, team, products, completed work or the services you provide. Recent photos taken by your team are often a useful place to start. Keep them relevant and make sure they represent your business honestly."
        ),
        para("5. Encourage honest customer reviews", "Heading2"),
        para(
            "A simple follow-up message can remind a satisfied customer to leave a review. You can share your review link or display a QR code at your location. Take time to reply to reviews, including critical ones. Thank customers for their feedback and respond calmly and helpfully. Do not buy reviews or offer rewards in exchange for them."
        ),
        para("6. Make sure your website supports your profile", "Heading2"),
        para(
            "Your website should show consistent business details, especially your name, address and phone number. Explain your main services on clear, useful pages and mention the areas you serve where it makes sense. Also check that the site works well on mobile phones and loads without unnecessary delays. A helpful website gives visitors more information after they find your profile."
        ),
        para("7. Build local mentions", "Heading2"),
        para(
            "Make sure your business is listed accurately in relevant, trusted directories. Where appropriate, look for genuine opportunities to be mentioned by local business groups, associations, partners or news websites. Focus on relevant sources and accurate information rather than collecting large numbers of low-quality links."
        ),
        para("8. Review your performance", "Heading2"),
        para(
            "Check the performance information available in your Google Business Profile. Look at the customer actions it reports, such as calls, website visits and requests for directions. Review the results over time and use them to spot areas that may need attention. For example, you may need clearer service information, updated photos or more complete opening hours."
        ),
        para("Mistakes worth avoiding", "Heading2"),
        para(
            "Creating more than one profile for the same business when a duplicate is not needed.",
            "ListBullet",
        ),
        para(
            "Using an address that does not represent the real business location or an eligible service area.",
            "ListBullet",
        ),
        para(
            "Displaying different phone numbers or business details across websites and directories.",
            "ListBullet",
        ),
        para("Leaving customer reviews and questions unanswered.", "ListBullet"),
        para("How long does it take to improve your ranking?", "Heading2"),
        para(
            "There is no fixed timeline for appearing more prominently on Google Maps. Results can vary with the location, competition and the quality and completeness of your business information. Keep your profile accurate and review its performance regularly rather than expecting an overnight change."
        ),
        para("Frequently asked questions", "Heading2"),
        para("Is Google Business Profile free?", "Heading3"),
        para("Yes. Creating and managing a Google Business Profile is free."),
        para("How long does it take to rank on Google Maps?", "Heading3"),
        para(
            "There is no guaranteed timeframe. It depends on factors such as your location, local competition and profile quality."
        ),
        para("Can my business appear on Google Maps without a website?", "Heading3"),
        para(
            "Yes. A business can have a Google Business Profile without a website, although a useful website can provide extra information and support your online presence."
        ),
        para("Keep improving, one step at a time", "Heading2"),
        para(
            "Better Google Maps visibility is usually the result of steady, accurate work—not a one-time change. Keep your business details current, share genuine photos, ask for honest feedback and make your website helpful to local customers. Small improvements, maintained consistently, can make it easier for people nearby to discover and understand your business."
        ),
        para("Need help with your website or local SEO?", "Heading2"),
        para(
            "Need help with your website or local SEO? Get in touch with Vanurtech Media to discuss your business goals."
        ),
    ]


def blog9() -> list[dict]:
    return meta_block(
        9,
        "7 Signs Your Business Needs a CRM",
        "/blog/signs-your-business-needs-crm",
        "7 Signs Your Business Needs a CRM",
        "Losing leads or missing follow-ups? Check these 7 signs your business needs a CRM and learn how to choose the right one.",
        "signs your business needs a CRM",
        "business needs CRM; custom CRM software; CRM for small business",
        "signs-your-business-needs-crm-hero.png",
        "7 signs your business needs a CRM, with a CRM dashboard on a laptop",
        6,
    ) + [
        para(
            "Running a business means juggling customers, chasing leads, tracking sales and keeping relationships alive. When you handle all of that through spreadsheets, notebooks or WhatsApp chats, things get messy fast."
        ),
        para(
            "That is where a CRM (Customer Relationship Management) system comes in. It keeps customer details, sales activity and follow-ups in one place."
        ),
        para(
            "How do you know when your business needs one? Here are seven common signs your business needs a CRM."
        ),
        para("1. You Are Losing Track of Customer Details", "Heading2"),
        para("Do you store customer details in spreadsheets, notebooks or phone contacts?"),
        para(
            "When details are spread across places, finding the right information when you need it becomes hard. A CRM keeps customer names, phone numbers, email addresses, enquiry details and past conversations in one system."
        ),
        para("2. You Forget to Follow Up with Leads", "Heading2"),
        para(
            "Not every customer decides after the first call. Some need information or more time before they buy."
        ),
        para(
            "If your team forgets to follow up, you may lose customers. A CRM helps you set follow-up reminders and see which leads need attention."
        ),
        para("3. Your Sales Team Has Trouble Managing Leads", "Heading2"),
        para(
            "When several employees handle customer enquiries, it gets confusing to know who is responsible for each lead."
        ),
        para(
            "A CRM lets businesses assign leads to team members, check progress and keep an eye on sales activity. This makes the sales process more organized."
        ),
        para("4. You Cannot Easily Track Your Sales Performance", "Heading2"),
        para(
            "Do you know how many enquiries your business gets every month? How many turn into paying customers?"
        ),
        para(
            "Without records, understanding sales performance is hard. A CRM dashboard can help you track leads, sales activity, conversions and team performance."
        ),
        para("5. Customer Communication Is Not Organized", "Heading2"),
        para(
            "Customer conversations may happen over phone calls, emails, WhatsApp and other channels."
        ),
        para(
            "When these talks are not recorded properly, your team may miss details. A CRM helps keep a record of customer interactions so your team can understand past conversations and give better support."
        ),
        para("6. Your Business Is Growing, but Manual Work Is Increasing", "Heading2"),
        para(
            "As your business grows, the number of customers, enquiries and daily tasks goes up too."
        ),
        para(
            "Doing everything by hand takes time and raises the chance of mistakes. A CRM can help automate tasks such as follow-up reminders, lead assignments and customer updates, depending on its features."
        ),
        para("7. You Want to Improve Customer Relationships", "Heading2"),
        para("Customer relationships matter for long-term business growth."),
        para(
            "When your team understands customer needs, past interactions and pending requests, it becomes easier to give timely and relevant support. A CRM helps your business keep customer records and build stronger relationships."
        ),
        para("What Are the Benefits of Using a CRM?", "Heading2"),
        para("A CRM system can help your business:"),
        para("Manage all customer information in one place.", "ListBullet"),
        para("Track enquiries and sales opportunities.", "ListBullet"),
        para("Reduce missed follow-ups.", "ListBullet"),
        para("Improve team coordination.", "ListBullet"),
        para("Monitor sales performance.", "ListBullet"),
        para("Save time through automation.", "ListBullet"),
        para("Build stronger customer relationships.", "ListBullet"),
        para("How to Choose the Right CRM for Your Business", "Heading2"),
        para(
            "Before picking a CRM, think about your business requirements. Look for a system that offers:"
        ),
        para("Easy-to-use customer management.", "ListBullet"),
        para("Lead tracking and follow-up reminders.", "ListBullet"),
        para("Sales reports and dashboards.", "ListBullet"),
        para("Employee access and role management.", "ListBullet"),
        para("Integration with the tools your business already uses.", "ListBullet"),
        para("Custom features that match your workflow.", "ListBullet"),
        para(
            "A CRM should solve your business problems, not make daily work more complicated."
        ),
        para("Final Thoughts", "Heading2"),
        para(
            "If your business is losing leads, missing follow-ups or struggling to manage customer information, it may be time to consider a CRM system."
        ),
        para(
            "The right CRM can make customer management easier, improve sales coordination and help your business grow in an organized way."
        ),
        para("Looking for a CRM solution for your business?", "Heading2"),
        para(
            "At Vanurtech Media, we help businesses explore custom software and CRM development solutions based on their requirements. See our CRM development services or contact us."
        ),
        para("Frequently Asked Questions (FAQs)", "Heading2"),
        para("What is a CRM system?", "Heading3"),
        para(
            "A CRM system is software that helps businesses manage customer information, enquiries, sales activities and communication."
        ),
        para("Is CRM useful for small businesses?", "Heading3"),
        para(
            "Yes. Small businesses can use CRM software to organize leads, manage follow-ups and maintain customer records."
        ),
        para("Can a CRM help increase sales?", "Heading3"),
        para(
            "A CRM can support sales growth by helping teams track leads, follow up on time and manage sales opportunities."
        ),
        para("Is custom CRM software better than ready-made CRM software?", "Heading3"),
        para(
            "It depends on your requirements. Custom CRM software can be developed around your business workflow, while ready-made CRM software provides existing features."
        ),
        para("When should a business start using CRM software?", "Heading3"),
        para(
            "A business should consider CRM when managing customer details, tracking leads or following up manually becomes difficult."
        ),
    ]


def main():
    for num, data in [(7, blog7()), (8, blog8()), (9, blog9())]:
        path = EXTRACT / f"blog{num}.json"
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        print("Wrote", path)


if __name__ == "__main__":
    main()