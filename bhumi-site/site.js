// BHUMI — CINEMATIC JOURNAL
// Corrected single-page scrapbook layout.
// Original chapter text, photographs and captions are preserved.

// 1. OPENING PHOTOGRAPH
const openingPhoto = "eyes.jpg";

// 2. CHAPTER PHOTOGRAPHS
const chapterPhotos = {
  "01": { folder: "chapter-01", files: ["1.webp"] },
  "02": { folder: "chapter-02", files: ["1.webp"] },
  "04": { folder: "chapter-04", files: ["1.webp", "2.webp", "3.webp"] },
  "07": { folder: "chapter-07", files: ["1.webp"] },
  "13": {
    folder: "chapter-13",
    files: [
      "1.webp", "2.webp", "3.webp", "4.webp",
      "5.webp", "6.webp", "7.webp", "8.webp",
      "9.webp", "10.webp", "11.webp"
    ]
  },
  "15": { folder: "chapter-15", files: ["1.webp", "2.webp"] }
};

// 3. THE FIFTEEN CHAPTERS
// Original wording and paragraph order preserved.

const chapterSource = [
  [
    "How It Started",
    "The beginning",
    "A follow request, a simple Hey, and the beginning of a friendship.",
    [
      "After joining Shiv Nadar University, I knew I wouldn't be visiting my home gym as often. That's when I came across you. I found you pretty and wanted to get to know you, so I sent you a follow request on Instagram.",
      "You followed me back, and I decided to text you. I sent a simple **\"Hey\"**, hoping we could become friends.",
      "You replied sweetly, saying you'd love to be friends too.",
      "And just like that, a simple follow request and a little \"Hey\" became the beginning of this story.",
      "I had no idea what was waiting ahead."
    ],
    "early-conversations",
    "journal"
  ],
  [
    "Getting to Know Each Other",
    "The early conversations",
    "New platforms, late-night messages, voice notes and the first things we shared.",
    [
      "We started talking, sharing little things about ourselves, our colleges, courses and interests.",
      "I had created my Snapchat account just a day earlier, and then, around 3 AM, I received a request from you. Quite a coincidence, I'd say.",
      "A couple of days later, you told me about a party you were attending for your friend. You were making a scrapbook with 18 letters from 18 different people.",
      "I told you to enjoy yourself and text me whenever you were free. But you said you could text me from the party too. Honestly, that little thing stayed with me. I liked how naturally you made time to talk.",
      "That day, we spoke for a really long time, joked around, made fun of each other and shared quite a bit. You even asked me to send a voice note saying my name. I resisted for a while, but eventually gave in.",
      "I also told you about Arshiya.",
      "And slowly, we started getting to know each other a little better."
    ],
    "early-conversations",
    "journal"
  ],
  [
    "Why It Felt Different",
    "A different feeling",
    "After everything that had happened before, this connection felt different.",
    [
      "One thing I loved about those first few days was that I never asked to be a priority, but I felt chosen.",
      "I had just come out of a really difficult phase with Arshiya. Despite putting in so much effort, she hadn't chosen me, not even as a friend.",
      "And then came you.",
      "I had been a priority for other people before, but I had never felt this way about someone I was genuinely attracted to. This time, it felt different. Almost like a little miracle, or a gift from God after everything I had been through.",
      "Things were moving at a really good pace. If I had to describe it, I'd say we were almost at our peak.",
      "**But why not the peak?**",
      "Well, read ahead. ♡"
    ],
    "early-conversations",
    "quiet"
  ],
  [
    "The Mysterious Gym Baddie",
    "The little details",
    "Sometimes the smallest things become the memories we remember most.",
    [
      "I used to ask you why you never spoke to anyone at the gym. I told you I knew your brother and that I, on the other hand, talked to quite a few people there.",
      "You said you never wanted to talk to random people. And, well, between us, you were simply a **MYSTERIOUS GYM BADDIE**. 😂",
      "Then you shared a reel with me. It might sound like a small thing, but I remember how exciting it felt. I hadn't realised you could get close to someone so quickly that exchanging reels would become a part of your day.",
      "Soon, we created an Instagram Blend to see what each other was watching. A day or two later, we shared our music playlists.",
      "You saw my **PR Fav** playlist, but liked my other, more love-themed playlist better. Then I saw yours. You had such diverse music taste, and I realised I'd already heard and liked almost 90% of the songs you had saved.",
      "Until then, I'd been a YouTube Music person. But suddenly, I was buying Spotify Premium because I wanted to create a Blend with you and make playlists of my own.",
      "I even made playlists using both our names, hoping you'd like them. You weren't particularly fond of having your name in the titles, though. 😂",
      "I also put together playlists for different genres, using songs from both our collections.",
      "And just like that, music became another little thing we shared. ♡"
    ],
    "music",
    "editorial"
  ],
  [
    "The First Time We Met",
    "At the gym",
    "The first time we met in person.",
    [
      "When I was coming home for the weekend, I wanted to meet you. I couldn't go to the gym as planned, so I texted and asked if you'd like to meet or maybe take a small walk around the gym.",
      "You said yes.",
      "And we met.",
      "We spoke for around 30–35 minutes. We talked about normal things, shared bits of our past, and you told me about your two exes.",
      "Of course, I felt a little jealous. But somehow, just walking alongside you and being there with you at that moment made it easier.",
      "I also shared a little about my past, and then you left.",
      "When I got home, my father was waiting to talk to me. He called me into his room and told me he'd noticed a change in my behaviour. I seemed calmer, less anxious and, most importantly, happier.",
      "I'd honestly missed feeling happy for almost four years. Hearing my father notice that change meant more to me than I can explain.",
      "It felt like a blessing."
    ],
    "first-meeting",
    "photo-journal"
  ],
  [
    "The Thank-You Message and Where We Stood",
    "A little honesty",
    "A message about what those first few days meant to me.",
    [
      "I have this habit of writing thank-you messages or little paragraphs to people who make a difference in my life.",
      "So, I sent you one.",
      "I told you how happy you'd made me feel and how special those few days had been. Maybe it seemed like a lot after just three days of talking and one meeting, but I genuinely meant every word.",
      "For me, talking to you felt different. Other people could make me laugh or happy for a little while, but talking to you felt like a comfort corner.",
      "You also made it clear that you weren't looking for a relationship and wanted to be friends.",
      "I acknowledged that. Honestly, I wasn't ready for anything deep either, especially so soon after everything that had happened with Arshiya.",
      "I wasn't asking you to promise me anything. I just wanted you to understand how I felt.",
      "And at that point, what we had was more than enough for me. I wanted to save it."
    ],
    "first-meeting",
    "journal"
  ],
  [
    "Our Little Routine",
    "Calls, rituals and a change",
    "The calls, the little routines, and the first time things began to feel different.",
    [
      "A few days later, things were going really well.",
      "We had started talking on calls, and it wasn't always me initiating conversations anymore. You would reach out too. We replied within minutes most of the time, and talking started feeling natural.",
      "Around ten days into talking, there was a Saturday night when we started a call at around midnight.",
      "We spoke for about 35 minutes before you had to leave to play PUBG. You had told me about your plans beforehand, so I understood. Still, I was a little sad because I wanted to keep talking.",
      "During the call, I'd told you I was going to watch your favourite Harry Potter and that if you called, I'd pick up.",
      "I stayed awake until around 2:45 AM. Before sleeping, I sent you our **Bicep Photo Ritual** and a good-night message. I also mentioned that I hadn't expected you to remember to call, but I'd stayed awake anyway.",
      "The picture was my way of showing that I wasn't angry. It was our little ritual, after all.",
      "I had no idea that this tiny moment would eventually become the beginning of a misunderstanding."
    ],
    "breaking-point",
    "journal"
  ],
  [
    "The Sunday Everything Changed",
    "The misunderstanding",
    "A small misunderstanding became much bigger than I expected.",
    [
      "From Sunday onwards, things suddenly felt different. You thought I was mad at you, even though I wasn't, and somehow, our conversations became difficult.",
      "I told you I'd send a voice message when I got free. I was at a club fair from around 4:30 to 10 PM, so I couldn't do it earlier.",
      "As soon as I got free, I asked my friends for 15 minutes, recorded six voice messages and sent you the one I thought was best.",
      "I was only trying to explain that nothing was wrong and clear up the misunderstanding.",
      "But Sunday still ended with us fighting.",
      "On Monday night, around midnight, things got worse. A simple misunderstanding had turned into miscommunication, and we eventually stopped talking.",
      "I kept asking if we could just start over. At around 3 AM, I finally asked whether you wanted to start again and, if not, whether I should wait.",
      "You told me you needed a break from talking to me and that I shouldn't wait for you.",
      "I understood what you were saying.",
      "But I wasn't ready to walk away."
    ],
    "breaking-point",
    "journal"
  ],
  [
    "I Know You Asked Me Not to Wait",
    "Trying to understand",
    "I knew she had asked me not to wait. Still, I found it difficult to walk away.",
    [
      "On Tuesday night, I sent you another message.",
      "I knew you'd asked me not to wait, but I still wanted you to know that I wasn't leaving. I told you I'd be there whenever you felt like texting.",
      "I wasn't trying to change your mind or ask you for a relationship. I simply valued what we had and didn't want to walk away from it.",
      "After that, it was mostly waiting.",
      "I kept hoping that maybe you'd text, maybe we'd talk things through, or maybe things would become normal again.",
      "I tried sending snaps and sharing reels, hoping they'd give us a reason to start talking.",
      "I also started questioning myself. Was I being desperate? Was it wrong to want to talk to someone, to care about them, or to make an effort?",
      "I didn't want to define what we were or decide whether it was friendship, attraction or something more.",
      "I just wanted to let things happen naturally.",
      "There was still so much I wanted to say, and the hardest part was not knowing when—or whether—we'd get to talk again."
    ],
    "waiting",
    "quiet"
  ],  [
    "The Aloo Parantha and the Unexpected Hey",
    "A small attempt to reconnect",
    "A small message, a familiar food, and another chance to talk.",
    [
      "I went home on a Friday morning after finding out it was a holiday. I decided to visit the gym, partly because I wanted to see you and maybe get a chance to talk.",
      "You seemed completely normal, going about your day and talking to people. I wasn't upset with you for that, but I couldn't help feeling jealous. I just wished I could be the person you were talking to.",
      "After coming home, I sent you a snap of an aloo parantha because I remembered you loved it. I hoped it might start a conversation.",
      "Later, around 8:30 PM, I texted you:",
      "**\"Hi.\"**",
      "I waited the entire night. You had seen the message, but there was no reply.",
      "The next afternoon, while I was at a birthday party, your reply finally came.",
      "**\"Hey.\"**",
      "I wasn't expecting it.",
      "I asked if we could meet and talk things through. And you replied:",
      "**\"Sure.\"**",
      "Honestly, I hadn't expected that either.",
      "We decided to meet after the gym and take a short walk. I wasn't sure how the conversation would go, but we spoke, cleared up the misunderstanding and tried to understand each other.",
      "I also realised that sometimes my emotions made my reactions bigger than the situation itself, and that this had made things awkward.",
      "But we talked it out.",
      "And somehow, we became friends again. ♡"
    ],
    "reconnecting",
    "photo-journal"
  ],
  [
    "Things Were Normal Again, Weren't They?",
    "The change in rhythm",
    "We were speaking again, but I was still trying to understand the distance.",
    [
      "The night after we met, you told me your parents had found out you'd been out walking with someone. You said you'd told them I was your friend.",
      "We were hoping to talk on a call later, but you were playing PUBG and eventually went to sleep. When I didn't hear back, I started wondering if something was still wrong.",
      "The next day, around 4 PM, you replied and sent me two voice notes. You explained that your parents had apparently been told you'd been seen walking on the road, holding hands with a boy.",
      "Except we hadn't even held hands.",
      "You weren't sure who had told them either. You thought it might have been a family friend or someone else.",
      "For the next few days, things felt different again. Your replies were slower, and we weren't talking as much as before. I eventually told you what was bothering me. I wasn't asking you to text constantly; I just wanted you to talk whenever you were free.",
      "You said you'd been texting everyone less, not just me. I understood that, but I still struggled to understand where I stood.",
      "Then, one Wednesday night, things started getting better. We were talking properly again, and I genuinely felt happy.",
      "But then you told me that your ex had started texting you again and that you had been talking to him.",
      "I knew you hadn't completely moved on. I wanted you to be happy, but I also couldn't help wondering what this meant for us.",
      "And just when I thought things were getting better, I found myself confused all over again."
    ],
    "reconnecting",
    "journal"
  ],
  [
    "September: The Things I Couldn't Say",
    "Friday, 11 September – Monday, 14 September",
    "I wasn't asking for a relationship. I wanted to feel that the friendship mattered to both of us.",
    [
      "By Friday, 11 September, I was struggling to understand what I was feeling. I wasn't sleeping properly, and everything had started affecting me more than I could handle.",
      "I had so much I wanted to tell you. I wanted you to know that I had developed genuine feelings for you, but I wasn't asking you to date me or feel the same way.",
      "I just wanted some genuine interest from your side.",
      "There was one thought that kept coming back to me:",
      "**\"I TAKE OUT TIME FROM MY DAY TO TALK TO YOU, WHILE YOU TALK TO ME IF YOU HAVE TIME OR YOU ARE BORED.\"**",
      "That was what hurt. I wanted to feel that you wanted to talk to me too.",
      "On 14 September, I told you I would be busy and wouldn't be able to make time to talk. But when I found out I'd scored well in my quiz, you were the first person I wanted to tell.",
      "You replied, **\"wow.\"**",
      "When I suggested we talk that night, you said:",
      "**\"agar time hua toh pakka.\"**",
      "And once again, I was left wondering why I was always the one trying to make time, meet, and sort things out.",
      "I didn't want to be the only person trying to keep our bond alive. I wanted to feel that the effort mattered to both of us.",
      "Somewhere along the way, I had let all of this affect my sleep, my routine and even my attendance.",
      "I knew I had feelings for you. I just didn't know how to carry them without letting them take over everything."
    ],
    "reflection",
    "journal"
  ],
  [
    "The Mid-Semester Days: When We Were Happy",
    "The mid-semester period",
    "This part deserves to be remembered for the happiness that was there.",
    [
      "And then came a phase that I genuinely want to remember for the good it brought.",
      "During the mid-semester period, things were happy again. We were both making an effort. There were little ups and downs, of course, but we managed to get past them.",
      "We studied together for my mid-sems, spent late nights on calls, and shared moments that made me feel accepted in a way I hadn't expected.",
      "I even made you Shubman Gill posters and little messages to cheer you up before your exams. I just wanted to make you smile and remind you that you had someone cheering for you.",
      "And then there were our video calls. The little moments, the pictures and the memories I still want to keep.",
      "**The Calls I Remember.**",
      "Life outside all this wasn't particularly easy either. My grandfather was dealing with cancer and TB, my roommate was unwell, and college had become difficult. I couldn't go home, and there was a lot happening around me.",
      "But amidst everything, those happy moments with you meant a lot.",
      "I don't want to remember this entire journey only for the difficult days. We did have good days. We did make each other happy, and for a while, things felt genuinely nice.",
      "I want to remember those days too. ♡"
    ],
    "mid-semester",
    "gallery"
  ],
  [
    "A Reflection of Myself",
    "9 November 2026 | 12:20 AM",
    "A moment of stepping back and choosing my own peace.",
    [
      "Today, I removed you from my private Instagram account. It might seem like a small thing, but it felt difficult. I cried before going to sleep, and I realised how much this entire situation had affected me.",
      "When we first started talking, I was genuinely happy. I looked forward to our conversations, calls, playlists and all the little things we shared. For a while, having you in my everyday life felt special.",
      "But things changed. I kept trying to understand you, your perspective and your circumstances. I kept hoping things would return to how they were in the beginning.",
      "I think I was so focused on understanding you that I overlooked something important: understanding someone doesn't automatically mean that both people want the same thing.",
      "I never wanted constant attention or a promise of a relationship. I wanted mutual interest. I wanted to feel that you sometimes looked forward to talking to me too.",
      "Instead, I gradually found myself waiting for messages, calls and conversations. Your absence started affecting parts of my life that had nothing to do with you.",
      "I don't want to blame you for that. You have your own life, feelings and boundaries. But I also have to accept that this situation was hurting me.",
      "Removing you from my private account felt like another step towards accepting that I couldn't keep holding on in the same way.",
      "I still value the good memories. I don't want to pretend they meant nothing.",
      "But I need to start choosing my own peace too."
    ],
    "reflection",
    "quiet"
  ],
  [
    "Kasol, Malaysia and the Last Conversation",
    "The final chapter",
    "The last attempts to understand each other, and the conversation that brought this story to its end.",
    [
      "After your mid-semester examinations, I went to Kasol with my friends. I knew how much you loved mountains, and I wanted to share that experience with you.",
      "You were happy for me and wished me a great trip. That made me happy too.",
      "But things were changing again.",
      "You were preparing for your Malaysia concert on the 1st, and around nine or ten days had passed without us having a proper conversation. I understood that you had exams, travel plans, Diwali and your own things to manage. I never expected you to put everything aside.",
      "Still, I missed talking to you. I kept wondering whether you had become bored of me. I didn't know if that was actually the case, but the thought stayed with me.",
      "What hurt most was feeling that I was still trying to make time for you, while our conversations were slowly disappearing.",
      "Eventually, after removing you from my private account, we spoke again.",
      "I tried to explain what had been bothering me. I wanted you to understand that it wasn't about demanding your time. I simply wanted to talk to you, and I missed how naturally we used to do that.",
      "I tried to explain my side, acknowledge where I had gone wrong and make one final attempt to communicate properly.",
      "And then came the last conversation.",
      "**Let's not talk anymore.**"
    ],
    "final-conversation",
    "final"
  ]
];

// Build chapter objects.
const chapters = chapterSource.map((entry, index) => ({
  number: String(index + 1).padStart(2, "0"),
  title: entry[0],
  date: entry[1],
  intro: entry[2],
  body: entry[3],
  folder: entry[4],
  layout: entry[5],
  media: []
}));

// 4. MEDIA HELPERS

function asset(folder, filename) {
  return `assets/${folder}/${filename}`;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatInline(value = "") {
  return escapeHTML(value).replace(
    /\*\*(.+?)\*\*/g,
    "<strong>$1</strong>"
  );
}

function mediaMarkup(item, folder) {
  const src = asset(folder, item.file);
  const caption = escapeHTML(item.caption || "");
  const alt = escapeHTML(item.alt || item.caption || "A personal memory");

  if (item.type === "video") {
    const poster = item.poster
      ? `poster="${asset(folder, item.poster)}"`
      : "";

    return `
      <figure class="memory-media">
        <video controls playsinline preload="metadata" ${poster}>
          <source src="${src}">
          Your browser does not support video playback.
        </video>
        ${caption ? `<figcaption>${caption}</figcaption>` : ""}
      </figure>
    `;
  }

  if (item.type === "audio") {
    return `
      <figure class="audio-memory">
        <p>${caption || "Voice message"}</p>
        <audio controls preload="none">
          <source src="${src}">
          Your browser does not support audio playback.
        </audio>
      </figure>
    `;
  }

  return `
    <figure class="memory-media">
      <button
        class="image-open"
        type="button"
        data-src="${src}"
        data-caption="${caption}"
        aria-label="Open image: ${alt}"
      >
        <img loading="lazy" src="${src}" alt="${alt}">
      </button>
      ${caption ? `<figcaption>${caption}</figcaption>` : ""}
    </figure>
  `;
}

function renderParagraphs(paragraphs = []) {
  return paragraphs.map(paragraph => `<p>${formatInline(paragraph)}</p>`).join("");
}

function renderSections(sections = []) {
  return sections.map(section => `
    <section class="chapter-subsection">
      <h3>${escapeHTML(section.title)}</h3>
      ${renderParagraphs(section.body)}
    </section>
  `).join("");
}

function renderQuote(quote) {
  if (!quote) return "";
  return `<blockquote>${formatInline(quote)}</blockquote>`;
}

function renderHighlights(highlights = []) {
  if (!highlights.length) return "";
  return `<div class="word-moments">${highlights.map(word => `<span>${escapeHTML(word)}</span>`).join("")}</div>`;
}

const photoCaptions = {
  "01": ["the first hey"],
  "02": ["3 AM, and there you were"],
  "04": ["our gym era", "the music we shared", "little things we saved"],
  "07": ["our little routine"],
  "13": [
    "a day worth keeping",
    "one of those calls",
    "a little mid-semester magic",
    "the silly moments",
    "good days, properly saved",
    "a favourite memory",
    "the calls I remember",
    "just us being us",
    "a little happiness",
    "one for the scrapbook",
    "core memory"
  ],
  "15": ["view from Kasol", "the last conversation"]
};

function renderMediaItem(item, folder, chapterNumber, index) {
  const caption =
    item.caption ||
    (photoCaptions[chapterNumber] || [])[index] ||
    `memory no. ${index + 1}`;

  return mediaMarkup({ ...item, caption }, folder);
}// 5A. SINGLE-PAGE CHAPTER RENDERING

// Split longer chapters into full-width pages.
// Paragraphs are never cut in the middle.
function splitIntoPages(paragraphs, limit = 1550) {
  const pages = [];
  let currentPage = [];
  let currentLength = 0;

  paragraphs.forEach(paragraph => {
    const paragraphLength = paragraph.length;

    if (
      currentPage.length > 0 &&
      currentLength + paragraphLength > limit
    ) {
      pages.push(currentPage);
      currentPage = [];
      currentLength = 0;
    }

    currentPage.push(paragraph);
    currentLength += paragraphLength;
  });

  if (currentPage.length) {
    pages.push(currentPage);
  }

  return pages.length ? pages : [[]];
}

function renderSinglePage(
  chapter,
  content,
  pageIndex,
  pageCount,
  kind = "story",
  isFirst = false
) {
  const pageNumber =
    `${String(pageIndex + 1).padStart(2, "0")} / ${String(pageCount).padStart(2, "0")}`;

  return `
    <section
      class="notebook-page scrapbook-single-page scrapbook-${kind} ${isFirst ? "notebook-page-opening" : ""}"
      data-page="${pageIndex}"
      aria-label="${escapeHTML(chapter.title)}, page ${pageIndex + 1}"
    >
      <span class="paper-hole paper-hole-one" aria-hidden="true"></span>
      <span class="paper-hole paper-hole-two" aria-hidden="true"></span>

      <div class="single-page-inner">

        <div class="single-page-heading">
          <span class="chapter-kicker">
            CHAPTER ${chapter.number}
          </span>

          <span class="single-page-date">
            ${escapeHTML(chapter.date)}
          </span>
        </div>

        ${isFirst ? `
          <header class="single-page-title">
            <p class="eyebrow">A LITTLE MEMORY BOOK</p>
            <h2>${escapeHTML(chapter.title)}</h2>
            ${chapter.intro
              ? `<p class="chapter-intro">${escapeHTML(chapter.intro)}</p>`
              : ""}
          </header>
        ` : `
          <div class="single-page-continuation">
            <span>CHAPTER ${chapter.number} · CONTINUED</span>
            <h3>${escapeHTML(chapter.title)}</h3>
          </div>
        `}

        <div class="single-page-content">
          ${content}
        </div>

        <span class="single-page-decoration" aria-hidden="true">
          ${kind === "photos" ? "📸 saved with care ♡" : "collected with care ♡"}
        </span>

      </div>

      <span class="page-number">${pageNumber}</span>
    </section>
  `;
}

function renderChapter(chapter) {
  const gallery = chapterPhotos[chapter.number];

  const mediaItems = gallery
    ? gallery.files.map((file, index) => ({
        file,
        alt: `Memory ${index + 1} from ${chapter.title}`
      }))
    : (chapter.media || []);

  const storyContent = [
    ...(chapter.body || []),
    ...(chapter.sections || []).flatMap(section => [
      `**${section.title}**`,
      ...(section.body || [])
    ]),
    ...(chapter.quote ? [chapter.quote] : []),
    ...(chapter.highlights || [])
  ];

  const textPages = splitIntoPages(storyContent);
  const renderedPages = [];

  // TEXT PAGES
  textPages.forEach((paragraphs, index) => {
    const content = renderParagraphs(paragraphs);

    renderedPages.push(
      renderSinglePage(
        chapter,
        content,
        renderedPages.length,
        textPages.length + Math.ceil(mediaItems.length / 4),
        "story",
        index === 0
      )
    );
  });

  // PHOTO PAGES — kept separate from the text.
  if (mediaItems.length) {
    const folder =
      gallery?.folder ||
      chapter.folder ||
      "mid-semester";

    const photosPerPage = 4;
    const photoPages = [];

    for (let i = 0; i < mediaItems.length; i += photosPerPage) {
      photoPages.push(mediaItems.slice(i, i + photosPerPage));
    }

    photoPages.forEach((items, photoPageIndex) => {
      const mediaContent = `
        <div class="single-page-photo-grid">
          ${items.map((item, localIndex) => {
            const actualIndex =
              photoPageIndex * photosPerPage + localIndex;

            return renderMediaItem(
              item,
              folder,
              chapter.number,
              actualIndex
            );
          }).join("")}
        </div>
      `;

      const totalPages = textPages.length + photoPages.length;

      renderedPages.push(
        renderSinglePage(
          chapter,
          mediaContent,
          renderedPages.length,
          totalPages,
          "photos",
          false
        )
      );
    });
  }

  // UPDATE PAGE COUNTS FOR ALL PAGES
  const totalPages = renderedPages.length;

  const stickers = [
    "📸", "🎧", "☕", "🎟️", "✨",
    "🧸", "🍀", "💿", "🎞️", "📝",
    "🪩", "🤍", "🎲", "🌟", "📎"
  ];

  const chapterStickerA =
    stickers[(Number(chapter.number) * 3) % stickers.length];

  const chapterStickerB =
    stickers[(Number(chapter.number) * 5 + 2) % stickers.length];

  return `
    <article
      class="chapter chapter-${chapter.layout || "journal"}"
      id="chapter-${chapter.number}"
      data-chapter="${chapter.number}"
    >

      <div class="chapter-scrap chapter-scrap-one" aria-hidden="true">
        ${chapterStickerA}
      </div>

      <div class="chapter-scrap chapter-scrap-two" aria-hidden="true">
        ${chapterStickerB}
      </div>

      <div class="chapter-marquee" aria-hidden="true">
        <span>
          ★ OFFICIAL ARCHIVE OF CHAOS ★ CERTIFIED GOOD VIBES ★
          CORE MEMORIES ONLY ★ STILL MY FAVOURITE NOTIFICATION ★&nbsp;
        </span>
        <span>
          ★ OFFICIAL ARCHIVE OF CHAOS ★ CERTIFIED GOOD VIBES ★
          CORE MEMORIES ONLY ★ STILL MY FAVOURITE NOTIFICATION ★&nbsp;
        </span>
      </div>

      <div
        class="notebook"
        data-notebook
        tabindex="0"
        aria-label="Notebook for ${escapeHTML(chapter.title)}"
      >

        <div class="notebook-binding" aria-hidden="true"></div>

        <div class="notebook-stage">
          ${renderedPages.map((page, index) => {
            // Replace the page counter with the final total.
            return page.replace(
              /<span class="page-number">.*?<\/span>/,
              `<span class="page-number">${String(index + 1).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}</span>`
            );
          }).join("")}
        </div>

        <div class="notebook-controls" aria-label="Page controls">

          <button
            class="page-arrow page-prev"
            type="button"
            data-page-prev
            aria-label="Previous page"
            disabled
          >
            ←
          </button>

          <span class="page-status" aria-live="polite">
            01 / ${String(totalPages).padStart(2, "0")}
          </span>

          <button
            class="page-arrow page-next"
            type="button"
            data-page-next
            ${totalPages <= 1 ? "disabled" : ""}
            aria-label="Next page"
          >
            →
          </button>

        </div>

        <p class="page-hint">
          turn the page · there's more to keep ✨
        </p>

      </div>

      <div class="chapter-peel" tabindex="0">
        <span>classified note 👀</span>
        <strong>this page is a keeper ♡</strong>
      </div>

    </article>
  `;
}

// 6. PAGE TURNING

function initialiseNotebooks() {
  document.querySelectorAll("[data-notebook]").forEach(notebook => {
    const pages = Array.from(
      notebook.querySelectorAll(".notebook-page")
    );

    const prev = notebook.querySelector("[data-page-prev]");
    const next = notebook.querySelector("[data-page-next]");
    const status = notebook.querySelector(".page-status");

    let current = 0;
    let pointerStart = null;
    let moved = false;

    function showPage(index, direction = 1) {
      if (!pages.length) return;

      const target = Math.max(
        0,
        Math.min(pages.length - 1, index)
      );

      if (target === current) return;

      const oldPage = pages[current];
      const newPage = pages[target];

      oldPage.classList.remove("is-active");

      oldPage.classList.add(
        direction > 0
          ? "turned-forward"
          : "turned-backward"
      );

      newPage.classList.remove(
        "turned-forward",
        "turned-backward"
      );

      newPage.classList.add(
        "is-active",
        direction > 0
          ? "arriving-forward"
          : "arriving-backward"
      );

      window.setTimeout(() => {
        newPage.classList.remove(
          "arriving-forward",
          "arriving-backward"
        );
      }, 460);

      window.setTimeout(() => {
        oldPage.classList.remove(
          "turned-forward",
          "turned-backward"
        );
      }, 460);

      current = target;

      if (prev) prev.disabled = current === 0;
      if (next) next.disabled = current === pages.length - 1;

      if (status) {
        status.textContent =
          `${String(current + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
      }

      notebook.dataset.currentPage = String(current + 1);
    }

    pages.forEach((page, index) => {
      page.classList.toggle("is-active", index === 0);
    });

    if (prev) {
      prev.addEventListener("click", () => {
        showPage(current - 1, -1);
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        showPage(current + 1, 1);
      });
    }

    notebook.addEventListener("keydown", event => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showPage(current + 1, 1);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPage(current - 1, -1);
      }
    });

    notebook.addEventListener("pointerdown", event => {
      if (event.target.closest("button, a, video, audio")) return;

      pointerStart = {
        x: event.clientX,
        y: event.clientY,
        id: event.pointerId
      };

      moved = false;
    });

    notebook.addEventListener("pointermove", event => {
      if (!pointerStart || pointerStart.id !== event.pointerId) return;

      if (Math.abs(event.clientX - pointerStart.x) > 8) {
        moved = true;
      }
    });

    notebook.addEventListener("pointerup", event => {
      if (!pointerStart || pointerStart.id !== event.pointerId) return;

      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;

      if (
        Math.abs(dx) > 48 &&
        Math.abs(dx) > Math.abs(dy) * 1.2
      ) {
        showPage(
          current + (dx < 0 ? 1 : -1),
          dx < 0 ? 1 : -1
        );
      }

      pointerStart = null;
    });

    notebook.addEventListener("pointercancel", () => {
      pointerStart = null;
    });

    notebook.addEventListener("click", event => {
      if (!moved || event.target.closest("button, a, .image-open")) {
        return;
      }

      moved = false;
    });
  });
}

// 7. CHAPTER INDEX LINKS

function initialiseIndexLinks() {
  document.querySelectorAll(
    ".chapter-index a[href^='#chapter-']"
  ).forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

      history.replaceState(
        null,
        "",
        link.getAttribute("href")
      );
    });
  });
}

// 8. FINAL PHOTOGRAPH

function renderEnding() {
  return `
    <figure class="memory-media final-keepsake">
      <button
        class="image-open"
        type="button"
        data-src="${asset("ending", "bhumi.webp")}"
        data-caption="A photograph kept at the end."
        aria-label="Open the final photograph"
      >
        <img
          loading="lazy"
          src="${asset("ending", "bhumi.webp")}"
          alt="A preserved photograph"
        >
      </button>
    </figure>
  `;
}

// 9. BUILD THE JOURNAL

const nav = document.getElementById("chapterNav");
const chapterRoot = document.getElementById("chapters");

if (nav && chapterRoot) {
  nav.innerHTML = chapters.map(chapter => `
    <a
      href="#chapter-${chapter.number}"
      aria-label="Go to chapter ${chapter.number}"
    >
      ${chapter.number}
    </a>
  `).join("");

  const indexMarkup = `
    <section
      class="chapter-index"
      id="chapter-index"
      aria-labelledby="indexTitle"
    >
      <div class="index-paper">

        <p class="eyebrow">A LITTLE BOOK OF MEMORIES</p>

        <h2 id="indexTitle">The contents...</h2>

        <p class="index-note">
          a page for every little part of the story
        </p>

        <ol class="index-list">
          ${chapters.map(chapter => `
            <li>
              <a href="#chapter-${chapter.number}">
                <span class="index-number">
                  ${chapter.number}
                </span>

                <span class="index-chapter-title">
                  ${escapeHTML(chapter.title)}
                </span>

                <span class="index-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          `).join("")}
        </ol>

        <span class="index-scribble" aria-hidden="true">
          take your time ♡
        </span>

      </div>
    </section>
  `;

  const intro = document.querySelector(".intro");

  if (
    intro &&
    !document.getElementById("chapter-index")
  ) {
    intro.insertAdjacentHTML("afterend", indexMarkup);
  }

  chapterRoot.innerHTML = chapters
    .map(renderChapter)
    .join("");

  initialiseNotebooks();
  initialiseIndexLinks();

  const finalMedia = document.getElementById("finalMedia");

  if (finalMedia) {
    finalMedia.innerHTML = renderEnding();
  }
}

// 10. OPENING PHOTOGRAPH

const hero = document.getElementById("heroImage");

if (hero && openingPhoto) {
  hero.style.backgroundImage =
    `url("${asset("opening", openingPhoto)}")`;

  hero.classList.add("has-image");
}

// 11. MOBILE CHAPTER MENU

const toggle = document.getElementById("menuToggle");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen =
      toggle.getAttribute("aria-expanded") === "true";

    toggle.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// 12. IMAGE LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

document.addEventListener("click", event => {
  const button = event.target.closest(".image-open");

  if (!button || !lightbox || !lightboxImage) return;

  lightboxImage.src = button.dataset.src;

  lightboxImage.alt =
    button.getAttribute("aria-label") || "Memory";

  if (lightboxCaption) {
    lightboxCaption.textContent =
      button.dataset.caption || "";
  }

  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();
  }
});

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener("click", () => {
    lightbox.close();
  });
}

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

// 13. GLOBAL KEYBOARD PAGE TURNING

document.addEventListener("keydown", event => {
  if (
    event.key !== "ArrowLeft" &&
    event.key !== "ArrowRight"
  ) return;

  if (
    event.target.closest(
      "input, textarea, select, button, dialog"
    )
  ) return;

  const notebooks = Array.from(
    document.querySelectorAll("[data-notebook]")
  );

  const active = notebooks.find(notebook => {
    const rect = notebook.getBoundingClientRect();

    return (
      rect.top < window.innerHeight * 0.72 &&
      rect.bottom > window.innerHeight * 0.28
    );
  });

  if (!active) return;

  active.focus({ preventScroll: true });

  active.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: event.key,
      bubbles: true
    })
  );
});

// 14. SUBTLE SPARKLE TRAIL

let sparkleLast = 0;

document.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse") return;

  const now = Date.now();

  if (now - sparkleLast < 95) return;

  sparkleLast = now;

  const sparkle = document.createElement("span");

  sparkle.className = "cursor-sparkle";
  sparkle.textContent =
    Math.random() > 0.5 ? "✦" : "·";

  sparkle.style.left = `${event.clientX}px`;
  sparkle.style.top = `${event.clientY}px`;

  document.body.appendChild(sparkle);

  window.setTimeout(() => sparkle.remove(), 850);
});

// 15. READING PROGRESS

const progress = document.getElementById("progressBar");

function updateProgress() {
  if (!progress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const percentage = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progress.style.width = `${percentage}%`;
}

window.addEventListener(
  "scroll",
  updateProgress,
  { passive: true }
);

window.addEventListener("resize", updateProgress);

updateProgress();

// 16. BEGIN READING

const beginReading = document.querySelector(".scroll-cue");

if (beginReading) {
  beginReading.setAttribute("href", "#chapter-01");

  beginReading.addEventListener("click", event => {
    event.preventDefault();

    const firstChapter =
      document.getElementById("chapter-01");

    if (firstChapter) {
      firstChapter.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

      history.replaceState(
        null,
        "",
        "#chapter-01"
      );
    }
  });
}

// Ambient audio intentionally remains disabled for now.

console.log(
  "Bhumi journal loaded successfully — 15 chapters."
);

/* =========================================================
   BHUMI — PERSONAL CHAPTER NOTES AND UNIQUE PAGE FOOTERS
   ========================================================= */

const bhumiChapterNotes = {
  "01": {
    label: "classified note 👀",
    message: "A simple little Hey. Who knew two letters would get their own chapter? 😂",
    footer: "the beginning of something lovely ♡"
  },
  "02": {
    label: "3 AM secrets 🌙",
    message: "Some people sleep at 3 AM. Some people send Snapchat requests. Priorities. 😂",
    footer: "a little midnight magic"
  },
  "03": {
    label: "tiny plot twist ✨",
    message: "A little miracle, an unexpected connection, and a story neither of us saw coming.",
    footer: "a feeling worth keeping"
  },
  "04": {
    label: "gym department 🏋️",
    message: "Official archive of gym sightings, playlists and one mysterious gym baddie. 👀",
    footer: "collected with a little chaos"
  },
  "05": {
    label: "first meeting files 📸",
    message: "Thirty-five minutes. A little walk. Quite a lot to remember.",
    footer: "one meeting, many memories"
  },
  "06": {
    label: "a little honesty 📝",
    message: "A thank-you message with a whole lot of feelings tucked inside it.",
    footer: "written with a full heart"
  },
  "07": {
    label: "important tradition 💪",
    message: "The Bicep Photo Ritual. No cancellations, no excuses. 😂",
    footer: "our little routine"
  },
  "08": {
    label: "voice note archive 🎙️",
    message: "Six voice notes recorded. One sent. Overthinking deserves its own award. 😭",
    footer: "some things are hard to say"
  },
  "09": {
    label: "waiting room 📨",
    message: "A lot of thoughts, a little patience, and absolutely no instruction manual.",
    footer: "a page between the lines"
  },
  "10": {
    label: "parantha files 🥔",
    message: "An aloo parantha made it into the archives. Honestly, iconic. 😂",
    footer: "a small moment, a big memory"
  },
  "11": {
    label: "plot update 🎬",
    message: "Things were normal again. At least, that was the plot summary at the time.",
    footer: "kept with a little tenderness"
  },
  "12": {
    label: "unsent thoughts 💌",
    message: "Some feelings take a few drafts before they find the right words.",
    footer: "a quiet page, honestly kept"
  },
  "13": {
    label: "happy days club ☀️",
    message: "Calls, posters, studying and little moments. This chapter gets a gold star. ⭐",
    footer: "the happy days, kept close"
  },
  "14": {
    label: "a reminder to myself 🍀",
    message: "Dear me: you deserve the same patience and kindness you give everyone else.",
    footer: "learning to choose my peace"
  },
  "15": {
    label: "last page, promise ♡",
    message: "No extra chapter after this one. Just a little space for everything that mattered.",
    footer: "the last page, kept with care"
  }
};

// Give every chapter its own note and footer.
document.querySelectorAll(".chapter").forEach(chapter => {
  const number = chapter.dataset.chapter;
  const note = bhumiChapterNotes[number];

  if (!note) return;

  // Personalise the little yellow note.
  const peel = chapter.querySelector(".chapter-peel");

  if (peel) {
    peel.innerHTML = `
      <span>${note.label}</span>
      <strong>${note.message}</strong>
    `;

    peel.setAttribute("role", "button");
    peel.setAttribute("aria-expanded", "false");
    peel.setAttribute("aria-label", "Open chapter note");
    peel.setAttribute("tabindex", "0");

    const toggleNote = () => {
      const isOpen = peel.classList.toggle("is-open");
      peel.setAttribute("aria-expanded", String(isOpen));
    };

    peel.addEventListener("click", toggleNote);

    peel.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleNote();
      }
    });
  }

  // Give each story page a different handwritten footer.
  chapter.querySelectorAll(".single-page-decoration").forEach(decoration => {
    const isPhotoPage = decoration.closest(".scrapbook-photos");

    decoration.textContent = isPhotoPage
      ? `📸 ${note.footer}`
      : note.footer;
  });
});

console.log("Bhumi chapter notes and personal footers added.");
