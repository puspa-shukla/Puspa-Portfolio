import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import LaserPointer from "@/components/section/laser-pointer";
import StoryCategoryRibbon from "@/components/section/story-category-ribbon";

const nepaliDateMention = /^(?:https?:\/\/)?(?:www\.)?nepalidate\.today$/i;

function linkNepaliDateMentions(text: string) {
  return text
    .split(/((?:https?:\/\/)?(?:www\.)?nepalidate\.today)/gi)
    .map((part, index) =>
      nepaliDateMention.test(part) ? (
        <a
          key={`${part}-${index}`}
          href="https://nepalidate.today"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-current underline-offset-4"
        >
          {part}
        </a>
      ) : (
        part
      ),
    );
}

// Edit these article objects to update the published copy.
const articles = [
  {
    id: "today-at-a-glance",
    title: "Nepali Date Today: A Clear Answer to a Daily Question",
    date: "December 5, 2026",
    readTime: "4 min read",
    summary: "A close look at how NepaliDate.Today answers “Aaja kati gate?” and what could make that answer even more useful.",
    paragraphs: [
      "“Aaja kati gate?” It is a small question with a place in everyday life: before filling in a form, calling family, or planning a puja. I reviewed NepaliDate.Today on December 5, 2026, to see how quickly it could answer.",
      "The date is given the strongest place on the page: १९ मंसिर २०८३, शनिवार, with an English-letter rendering nearby. That makes the answer easier to scan and gives readers another way to follow the Nepali date.",
      "The page also brings together details people may need next, including the tithi at sunrise, when it ends, sunrise and sunset, and Kathmandu time. Showing the tithi’s end time matters because a tithi can change during a civil day; labeling it clearly helps readers understand what the time refers to.",
      "The Nepal landscape imagery gives the page a sense of place, while the supporting article about today’s Nepali date explains a practical timezone wrinkle: the calendar day in Kathmandu may differ from the day where a Nepali reader lives abroad.",
      "There is room to improve. An at-a-glance Gregorian date would help readers filling out international forms, and any unavailable weather value should be presented plainly or omitted. The page would also benefit from a calmer balance between its date information and sponsor placements.",
      "My takeaway is that the core experience is useful because it answers the main question first and adds relevant context. A Gregorian date beside the Nepali date would make that answer more convenient for families and readers abroad.",
    ],
    nepali: "NepaliDate.Today मा आजको गतेसँगै तिथि, सूर्योदय, सूर्यास्त र नेपालको समय पनि देखिन्छ। फाराम भर्न वा विदेशमा रहेका परिवारसँग मिति मिलाउन ई.सं. मिति पनि मुख्य पृष्ठमै देखिए अझ सजिलो हुन्छ।",
  },
  {
    id: "date-converter",
    title: "A Nepali Date Converter Should Help You Get Forms Right",
    date: "December 5, 2026",
    readTime: "4 min read",
    summary: "Why a useful BS–AD converter needs clear labels, careful checking, and copy-ready results.",
    paragraphs: [
      "A date converter sounds like a small tool. But a date copied incorrectly onto a school, passport, or visa form can create avoidable work. A good converter should make the calendar system and the result unmistakable.",
      "In my review of NepaliDate.Today on December 5, 2026, I found a clear “today” date: 19 Mangsir 2083 BS, Saturday, corresponding to December 5, 2026 AD. I did not find a control for entering a date and converting it between Bikram Sambat and the Gregorian calendar.",
      "The site does offer useful guidance on writing a Nepali birth date on a form. The practical advice is to follow the date on the supporting certificate, check whether the form asks for BS or AD, and confirm the requested day–month–year order before submitting.",
      "The 2083 calendar entries also include source labels such as राजपत्र (gazette) and पात्रोको अभिलेख (calendar record). Those labels help readers understand where an entry comes from instead of treating every calendar item as equally certain.",
      "A strong next step would be a form-ready converter: let a reader enter a BS or AD date, show the converted date with the calendar clearly labeled, and offer a copy button. A short reminder to verify dates against official documents would make the result safer to use for paperwork.",
      "The opportunity is not just to convert a number. It is to help someone feel confident about which date to write, which calendar the form expects, and what to check before pressing submit.",
    ],
    nepali: "NepaliDate.Today मा आजको मिति र फाराममा जन्ममिति लेख्ने उपयोगी सल्लाह पाइन्छ। वि.सं. र ई.सं. बीच मिति बदल्ने, स्पष्ट लेबल भएको र सजिलै प्रतिलिपि गर्न मिल्ने औजार थपिए फाराम भर्नेहरूलाई अझ सहयोग हुन्छ।",
  },
  {
    id: "nepali-calendar",
    title: "A Nepali Calendar That Shows What It Knows",
    date: "December 5, 2026",
    readTime: "4 min read",
    summary: "Source labels and confidence notes can make a digital patro more useful for families planning important days.",
    paragraphs: [
      "In many Nepali homes, the patro helps families plan Dashain, birthdays, vrata, and holidays. I looked through the 2083 and 2084 calendar pages on NepaliDate.Today to see how their information is organized.",
      "The pages I reviewed present festivals, vrata, and special days in month-by-month lists. Readers can move to a month and open an entry for more detail. That format makes event information easy to browse, even though it is different from a traditional wall-calendar grid.",
      "What stood out was the use of source and status labels. Some 2083 entries identify a source such as राजपत्र (gazette) or पात्रोको अभिलेख (calendar record). The 2084 page distinguishes calculated or converted dates and groups entries awaiting confirmation under पुष्टि हुन बाँकी.",
      "The calendar also notes that a puja day or sait may not be the same as the day a tithi begins. That is a helpful distinction: readers can see that a calendar date and a ritual observance may follow different conventions, and know when to confirm details with their family or trusted calendar source.",
      "A month grid showing BS and AD dates side by side would make the calendar easier to use for people coordinating plans across countries. The current source and confidence labels are a strong foundation; pairing them with a clear visual month view could make the information easier to scan without hiding uncertainty.",
      "A calendar earns trust not by pretending every entry is certain, but by showing where information came from and when a reader should check again. That transparency is the feature I would keep at the center.",
    ],
    nepali: "NepaliDate.Today का २०८३ र २०८४ का पात्रोमा महिनाअनुसार चाडपर्व र विशेष दिनका सूची छन्। स्रोत र पुष्टि अवस्थाका लेबल उपयोगी छन्। वि.सं. र ई.सं. मिति सँगै देखिने महिनाको पात्रो थपिए परिवारलाई योजना बनाउन अझ सजिलो हुन्छ।",
  },
];

export default function NepaliDateBlogSection() {
  const categories = articles.map(({ id, title }) => ({
    label: title.startsWith("Nepali Date Today") ? "Nepali Date Today" : title.startsWith("A Nepali Date") ? "Nepali Date Converter" : "Nepali Calendar",
    href: `#${id}`,
    target: id,
  }));

  return (
    <div className="blog-story-page flex min-h-0 flex-col gap-y-8 pt-[4.5rem] text-[#17343a] dark:text-[#eef5f6] sm:gap-y-12">
      <StoryCategoryRibbon categories={categories} allStories={null} />
      <header id="all-articles" className="mx-auto w-full max-w-3xl scroll-mt-24 pt-6 sm:pt-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#c9d6d9] bg-white py-1.5 pl-3 pr-4 text-xs font-semibold tracking-wide text-[#33525a] dark:border-white/12 dark:bg-[#132c31] dark:text-[#b5cbd0]">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#3fb28a]" />
          PRODUCT REVIEWS · NEPALIDATE.TODAY
        </p>
        <h1 className="mb-0 mt-6 text-[clamp(2rem,6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
          Dates, calendars, and the details that matter
        </h1>
        <p className="mb-0 mt-6 max-w-2xl text-base leading-relaxed text-[#33525a] dark:text-[#b5cbd0] sm:text-lg">
          {linkNepaliDateMentions("Three practical reviews of NepaliDate.Today: how it presents today’s date, what a date converter could solve, and how calendar source labels help readers plan with confidence.")}
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-5xl gap-5 md:grid-cols-3">
        {articles.map((article, index) => (
          <a key={article.id} href={`#${article.id}`} className="group rounded-2xl border border-[#c9d6d9] bg-white p-5 transition hover:-translate-y-1 hover:border-[#5b9aaa] hover:shadow-lg dark:border-white/12 dark:bg-[#132c31] sm:p-6">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1f5f6b] dark:text-[#8ed7bc]">Article 0{index + 1}</span>
            <h2 className="mt-3 text-xl font-semibold leading-snug group-hover:text-[#1f5f6b] dark:group-hover:text-[#8ed7bc]">{article.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526b71] dark:text-[#b5cbd0]">{article.summary}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowUpRight aria-hidden="true" className="size-4" /></span>
          </a>
        ))}
      </div>

      <LaserPointer>
      <div className="mx-auto w-full max-w-3xl space-y-8">
        {articles.map((article, index) => (
          <article id={article.id} key={article.id} className="scroll-mt-24 rounded-3xl border border-[#d9e1e2] bg-white p-6 shadow-sm dark:border-white/12 dark:bg-[#132c31] sm:p-9">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#526b71] dark:text-[#b5cbd0]">
              <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="size-4" />{article.date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="size-4" />{article.readTime}</span>
              <span>By Puspa</span>
            </div>
            <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{article.title}</h2>
            <p className="mt-4 border-l-4 border-[#3fb28a] pl-4 text-lg font-medium leading-relaxed text-[#33525a] dark:text-[#b5cbd0]">{linkNepaliDateMentions(article.summary)}</p>
            <div className="prose prose-neutral mt-7 max-w-none text-pretty dark:prose-invert prose-p:leading-relaxed">
              {article.paragraphs.map((paragraph) => <p key={paragraph}>{linkNepaliDateMentions(paragraph)}</p>)}
              <h3>नेपालीमा छोटकरीमा</h3>
              <p lang="ne">{linkNepaliDateMentions(article.nepali)}</p>
            </div>
            <div className="mt-7 border-t border-[#e2e8e9] pt-5 dark:border-white/12">
              <Link href="https://nepalidate.today" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#17343a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f5f6b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb300] dark:bg-[#8ed7bc] dark:text-[#0d2125]">
                Visit NepaliDate.Today <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      </LaserPointer>
    </div>
  );
}
