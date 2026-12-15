import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MascotSpeechBubble } from '../components/OwlMascot';

const POSTS = [
  {
    tag: 'Beginner Guide',
    date: 'Dec 2026',
    title: 'Why print() Is Every Python Wizard’s First Spell',
    excerpt:
      'Before loops or classes, seeing your words appear in the console builds instant feedback loops. Here is how to debug with print() like a pro.',
    color: '#FF9600',
  },
  {
    tag: 'Game Design',
    date: 'Dec 2026',
    title: 'Designing Pyrex: Blending Retro Pixel RPGs with Tactile UI',
    excerpt:
      'How thick 3D borders, crisp pixel headers, and bite-sized XP milestones turn syntax drills into an adventure you look forward to.',
    color: '#1CB0F6',
  },
  {
    tag: 'Python Tips',
    date: 'Dec 2026',
    title: '5 Common Indentation Pitfalls (and How to Dodge Them)',
    excerpt:
      'Mixing tabs and spaces or forgetting the colon after `if` statements? Keep 4 spaces consistent and let your owl guide spot the rest.',
    color: '#58CC02',
  },
];

export function BlogPage() {
  return (
    <div className="bg-pixel-grid min-h-screen bg-[#0B101E] py-12 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-pixel text-[10px] uppercase tracking-widest text-[#FF9600]">
              Pyrex Chronicles
            </span>
            <h1 className="font-silkscreen mt-2 text-3xl font-bold text-white">
              Devlog &amp; Field Notes
            </h1>
          </div>

          <MascotSpeechBubble mood="wink" owlSize={64}>
            <p className="text-xs font-bold text-slate-200 sm:text-sm">
              Short reads between coding quests—curated by your friendly neighborhood owl!
            </p>
          </MascotSpeechBubble>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {POSTS.map((post) => (
            <article
              key={post.title}
              className="flex flex-col justify-between rounded-3xl border-2 border-[#263640] border-b-4 bg-[#131F24] p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span style={{ color: post.color }}>{post.tag}</span>
                  <span className="text-slate-500">{post.date}</span>
                </div>
                <h2 className="font-silkscreen mt-3 text-lg font-bold text-white">{post.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
              </div>
              <Link
                to="/learn"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#1CB0F6] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Practice in Curriculum
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
