// ============================================
// Member Revolution — Site Configuration
// ============================================
// Edit this file to update content across the entire site.
// ============================================

var SITE_CONFIG = {

    // ---- GENERAL ----
    siteName: "Member Revolution",
    siteTagline: "Built with purpose.",
    copyrightYear: "2026",


    // ---- IMPORTANT LINKS ----
    // Change these when you get new links
    joinFormUrl: "https://forms.gle/zZHGCpbhrDvQmyGT9",


    // ---- HOME PAGE ----
    home: {
        heroLabel: "Official Website",
        heroTitle: 'Welcome to<br><span class="accent">Member</span><br>Revolution.',
        heroDescription: "Your one-stop destination for everything about our nation. Explore the diverse aspects of Member Revolution — from its rich history to the latest developments shaping our future.",

        // Manifesto / Big Quote
        manifestoQuote: 'We are a nation built on <em>loyalty</em>, driven by <em>freedom</em>, and united by a shared belief that every member matters. This isn\'t just a community — it\'s a <em>Revolution</em>.',
        manifestoAttribution: "— The Founders of Member Revolution",

        // Stats — change the numbers anytime
        stats: [
            { number: "50", suffix: "+", label: "Active Members" },
            { number: "3", suffix: "",  label: "Nation Leaders" },
            { number: "12", suffix: "", label: "News Articles" },
            { number: "1", suffix: "",  label: "Constitution" }
        ],

        // Quick-link cards
        linkCards: [
            {
                icon: "🏛️",
                title: "About Us",
                description: "Our values, what we offer, and what makes Member Revolution different.",
                url: "about.html"
            },
            {
                icon: "🤝",
                title: "Join Now",
                description: "Three simple steps to become a member. Application form and FAQ inside.",
                url: "join.html"
            },
            {
                icon: "📰",
                title: "Read News",
                description: "Latest articles, defense updates, and community stories from our reporters.",
                url: "news.html"
            }
        ]
    },


    // ---- ABOUT PAGE ----
    about: {
        heroLabel: "About Us",
        heroTitle: 'Who We Are &<br><span class="accent">What We Stand For.</span>',
        heroDescription: "The nation that promises justice, loyalty, and freedom. Here, your privacy is respected — always. We believe in building a community where every single member truly matters.",

        // Values
        values: [
            { icon: "⚖️", title: "Justice",     text: "Fair treatment and equal opportunity for every member, regardless of rank or role within the community." },
            { icon: "🔒", title: "Privacy",     text: "Your data is yours. No tracking, no surveillance, no compromises. We take your digital freedom seriously." },
            { icon: "🤝", title: "Loyalty",     text: "We stand by our members through thick and thin. Loyalty isn't just expected — it's given back tenfold." },
            { icon: "🕊️", title: "Freedom",     text: "Express yourself, share your ideas, and be who you are. Freedom of thought and expression is foundational." },
            { icon: "🏗️", title: "Innovation",  text: "From custom offices to specialized communication devices, we're always pushing forward with new ideas." },
            { icon: "🌍", title: "Community",   text: "More than a group — a family. Celebrations, birthdays, shared victories. This is what community looks like." }
        ],

        // Features
        features: [
            { icon: "⚡", title: "Real-Time Updates",    text: "Our hub is constantly evolving with news, events, and announcements straight from the heart of the nation." },
            { icon: "🏛️", title: "Rich Heritage",        text: "Dive into the history, culture, and identity that makes Member Revolution unlike any other community out there." },
            { icon: "🤝", title: "Open Membership",      text: "Joining is simple and open to everyone. Fill out a form, connect with leadership, and you're in. No barriers." },
            { icon: "🛡️", title: "Your Privacy First",   text: "We respect your privacy above all else. No trackers, no surveillance. Just a safe space for our community." },
            { icon: "📰", title: "Original Journalism",  text: "Member Revolution News covers events as they happen, with dedicated reporters and articles you won't find anywhere else." },
            { icon: "🎖️", title: "Roles & Recognition",  text: "Every member receives a custom role. Stand out, contribute, and climb through the ranks of our growing nation." }
        ]
    },


    // ---- JOIN PAGE ----
    join: {
        heroLabel: "Membership",
        heroTitle: 'Join the<br><span class="accent">Revolution.</span>',
        heroDescription: "Becoming a member is easy, free, and open to everyone. Follow the steps below, fill out the form, and you're in.",

        // Steps timeline
        steps: [
            { title: "Fill Out the Form",         text: "Click the button below and fill out the official join form. It takes less than two minutes. Seriously." },
            { title: "Connect with Leadership",   text: "After submitting, one of our leaders will reach out to welcome you personally and get you set up in the community." },
            { title: "Get Your Role",             text: "Once verified, you'll receive your custom role and full access to everything Member Revolution has to offer. Welcome aboard." }
        ],

        applicationText: "All you have to do is fill out the official form linked below. After submitting, the leader will connect with you personally, and you'll receive your custom role within the nation. It's quick, free, and open to everyone.",

        constitutionDesc: "The constitution outlines everything — current roles, national anthems, leadership structure, and the rules that govern our community. It's a living document, updated whenever needed. Essential reading for all members.",

        // FAQ — add, remove, or edit questions here
        faq: [
            {
                question: "Is it free to join Member Revolution?",
                answer: "Yes, absolutely. Membership is completely free. Just fill out the form on this page and you're in. No hidden fees, no catches."
            },
            {
                question: "How long does it take to get accepted?",
                answer: "Usually within a day or two. A leader will personally reach out to welcome you and assign your role. During busy periods it may take a bit longer, but we don't leave anyone waiting."
            },
            {
                question: "What roles are available?",
                answer: "Roles range from general member to specialized positions within the community. Check out the constitution for a full breakdown of the current role hierarchy and what each one means."
            },
            {
                question: "Can I fill out the form more than once?",
                answer: "Please don't. One submission per person is all we need. Duplicate entries slow down the process for everyone. If you made an error, reach out to leadership directly."
            },
            {
                question: "Is my privacy actually protected?",
                answer: "Yes. Privacy is one of our core values. We don't track you, we don't share your information, and we don't monitor your activity. What you do on your own time is your business."
            }
        ]
    },


    // ---- NEWS PAGE ----
    // To add a new article: just add a new object to the "articles" array below.
    // The FIRST article in the list will automatically be shown as the "Featured" story.
    news: {
        heroLabel: "Press Room",
        heroTitle: 'News &<br><span class="accent">Articles.</span>',
        heroDescription: "Stay informed with the latest happenings from across Member Revolution. Original reporting, community stories, and defense updates.",

        articles: [
            {
                tag: "Defense",
                date: "2026.03.20",
                title: "Victory Might Be Ours in the War Against Duckingdom",
                text: "Recently, we have eliminated the main food and weapon supply of Duckingdom from the war, causing them to have a shortage of not only weapons, but their source of energy as well! Not only that, we've also laid multiple sieges on multiple groups of soldiers in Duckingdom. We've been able to get special communication devices, by none other than Domando, to help us coordinate better than ever. With this amazing coordination, we can easily maneuver our way towards the largest groups of Ducking-Soldiers and lay sieges on them. We here at Member Revolution News thoroughly appreciate these soldiers, risking their lives for us!"
            },
            {
                tag: "Celebration",
                date: "2026.03.15",
                title: "Leader of Set B's Birthday Extravaganza",
                text: "In a big celebration, one lucky Leader of Set B got an amazing 70 presents for their birthday from family, friends, and citizens alike! The standout gift was a cool 'Shashibo Cube'. The birthday person thanked everyone and made a joke, saying, \"Must be a tough day for Domando, huh?\" This celebration showed how friendly and generous our community truly is."
            },
            {
                tag: "Upgrade",
                date: "2026.02.28",
                title: "Leaders Upgrade with Custom Offices and Cars",
                text: "Leaders at Member Revolution now have custom offices and personalized cars. Offices are designed for efficiency and personal style, while the cars show off our dynamic leadership. Domando gave the Leader of Set A a customized LECATBOB as his personal car — for free — showing gratitude for the recent boost in sales."
            },
            {
                tag: "Defense",
                date: "2026.02.14",
                title: "Supply Lines Cut in Duckingdom Offensive",
                text: "Our forces have eliminated major supply lines feeding the Duckingdom war effort. Weapons and energy sources are now critically low on their side. Combined with Domando's new communication devices, our coordination has reached unprecedented levels."
            },
            {
                tag: "Community",
                date: "2026.01.30",
                title: "New Members Welcome Event Breaks Records",
                text: "The latest wave of new members joining Member Revolution has been the largest yet. Leadership hosted a welcome event that brought together old and new members for the first time. Custom roles were distributed, and the community bonded over shared ambitions for the future."
            },
            {
                tag: "Announcement",
                date: "2026.01.12",
                title: "Constitution Updated with New Role Hierarchy",
                text: "The Member Revolution Constitution has received its first major update of the year. New roles have been introduced, existing responsibilities have been clarified, and the national anthem section has been refreshed. All members are encouraged to download the latest version."
            },
            {
                tag: "Culture",
                date: "2025.12.25",
                title: "Holiday Celebrations Across the Nation",
                text: "Member Revolution came alive during the holiday season with community events, gift exchanges, and virtual gatherings. Leadership sent personalized messages to every active member, reinforcing the tight-knit spirit that makes this nation special."
            }
        ]
    }

};

