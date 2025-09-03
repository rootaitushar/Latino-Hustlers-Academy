import { Play, BadgeCheck } from 'lucide-react';
import successAndrea from '@/assets/15.png';
import successPablo from '@/assets/14.webp';
import successSebastian from '@/assets/16.png';

// Earnings stickers
import earningsAndrea from '@/assets/13.png';
import earningsSebastian from '@/assets/14.png';

const Results = () => {
  // Presets for outside (half-overlap) placements
  const EARNINGS_OUTSIDE = {
    'left-bottom': '-left-6 bottom-28',
    'left-middle': '-left-6 top-1/2 -translate-y-1/2',
    'right-top': '-right-6 top-24',
    'right-middle': '-right-6 top-1/2 -translate-y-1/2',
  };

  const students = [
    {
      name: 'Andrea S.',
      rate: '$17.00/hr',
      earned: '$2K+ earned',
      status: 'UPWORK RISING TALENT',
      image: successAndrea,
      badgeTone: 'from-emerald-400 to-emerald-500',
      earningsImage: earningsAndrea,
      earningsPos: 'left-bottom', // half outside left, above name bar
      earningsW: 188,
      // Use earningsClass to fine tune by a few pixels if needed:
      // earningsClass: '-left-7 bottom-[116px]',
    },
    {
      name: 'Pablo O.',
      rate: '$20.00/hr',
      earned: '$3K+ earned',
      status: 'UPWORK RISING TALENT',
      image: successPablo,
      badgeTone: 'from-emerald-400 to-emerald-500',
      // No earnings sticker
    },
    {
  name: 'Sebastian T.',
  rate: '$17.00/hr',
  earned: '$60K+ earned',
  status: 'TOP RATED FREELANCER',
  image: successSebastian,
  badgeTone: 'from-teal-400 to-emerald-500',
  earningsImage: earningsSebastian,
  earningsW: 188,
  // move higher/lower as you like, and push further right with a larger negative right value
  earningsClass: 'top-[110px] -right-12',  // was e.g. -right-6; now moved more right
},
  ];

  return (
    <section id="results" className="relative bg-[#0e1624] py-20 overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'Varela, sans-serif' }}
          >
            Real Student <span className="text-[#18b169]">Success</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed">
            Latino Hustlers Academy students are{' '}
            <strong className="text-white">landing high-paying clients on Upwork</strong>{' '}
            earning thousands per month as virtual assistants, project managers, and recruiters.{' '}
            <strong className="text-[#18b169]">Are you ready to join them?</strong>
          </p>
        </div>

        {/* Cards: fixed 370 × 550 with 20px padding */}
        <div className="mt-12 grid gap-2 md:grid-cols-3 justify-center">
          {students.map((s, i) => (
            // Wrapper is relative so the earnings sticker can sit OUTSIDE the card
            <div key={i} className="relative mx-auto w-full max-w-[370px] md:w-[370px]">
              {/* Card */}
              <article
                className="
                  h-[550px]
                  rounded-3xl
                  bg-[#0b1220]/60
                  ring-1 ring-white/10
                  shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]
                  p-5
                  overflow-hidden
                  relative
                  z-0
                "
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  {/* background image */}
                  <img
                    src={s.image}
                    alt={s.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {/* subtle edge */}
                  <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl pointer-events-none" />

                  {/* Upwork/Top Rated badge (inside card, unchanged) */}
                  <div className="absolute top-3 left-3">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r ${s.badgeTone} shadow-lg`}
                    >
                      <BadgeCheck className="h-5 w-5" />
                      <span className="tracking-wide">{s.status}</span>
                    </div>
                  </div>

                  {/* play overlay */}
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-black/40 backdrop-blur-md ring-4 ring-white/15 flex items-center justify-center transition-transform duration-300 hover:scale-110 cursor-pointer">
                      <Play className="h-8 w-8 text-white fill-white ml-0.5" />
                      <span className="sr-only">Play student success video</span>
                    </div>
                  </div>

                  {/* bottom glass bar */}
                  <div className="absolute left-3 right-3 bottom-3">
                    <div className="rounded-xl bg-[#0b1220]/70 backdrop-blur-md ring-1 ring-white/10 px-4 py-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-semibold text-base md:text-lg">
                            {s.name}
                          </h3>
                          <p className="text-gray-300 text-xs md:text-sm">
                            {s.rate} &nbsp;•&nbsp; {s.earned}
                          </p>
                        </div>
                        <div className="h-9 w-9 rounded-full bg-emerald-500/20 border border-emerald-400/40 grid place-items-center">
                          <span className="text-emerald-300 font-bold">
                            {s.name.split(' ')[0][0]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Earnings sticker — OUTSIDE overlay (half out of the card) */}
              {s.earningsImage && (
                <div
                  className={`absolute z-10 ${
                    s.earningsClass ??
                    (s.earningsPos ? EARNINGS_OUTSIDE[s.earningsPos] : '-left-6 bottom-28')
                  }`}
                >
                  <img
                    src={s.earningsImage}
                    alt="Total earnings"
                    style={{ width: (s.earningsW ?? 188) + 'px' }}
                    className="h-auto rounded-xl shadow-2xl"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats (unchanged) */}
        <div className="mt-20 text-center">
          <h3
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: 'Varela, sans-serif' }}
          >
            Why Our System <span className="text-[#18b169]">Works</span>
          </h3>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#18b169]">$375K</div>
              <p className="mt-2 text-gray-300 text-sm leading-snug">
                Earned by Latinos who left their office jobs and joined our academy
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#18b169]">100+</div>
              <p className="mt-2 text-gray-300 text-sm leading-snug">
                Members who joined our program and now earn from home
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#18b169]">125+</div>
              <p className="mt-2 text-gray-300 text-sm leading-snug">
                Freelance jobs secured by members using our system
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#18b169]">0</div>
              <p className="mt-2 text-gray-300 text-sm leading-snug">
                Experience required—start from scratch with our guidance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
