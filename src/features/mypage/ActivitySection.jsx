import { useEffect, useMemo, useRef, useState } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import { differenceInCalendarDays, format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Chip, Loading } from '../../components/ui';
import { heatLevel, summarizeActivity, weekColumns, yearSummary, yearValues } from './activity';
import InlineError from './InlineError';

const MONTHS = Array.from({ length: 12 }, (_, i) => `${i + 1}월`);
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const SQUARE = 10;
const GUTTER = 2;
const WEEKDAY_LABEL = 30;
// react-calendar-heatmap 1.10은 가로 모드에서도 요일 글자 폭(30)만큼 아래 여백을 더 잡는다. 실제로 그린 높이까지만 보여 준다.
const DRAWN_HEIGHT = 14 + 7 * (SQUARE + GUTTER) - GUTTER;

function classFor(value) {
  if (!value?.count) return value?.future ? 'color-empty opacity-40' : 'color-empty';
  return `color-scale-${heatLevel(value.count)}`;
}

function describe(value) {
  if (!value) return '';
  const day = format(value.date, 'M월 d일 EEEE', { locale: ko });
  if (value.future) return day;
  return value.count ? `${day} · 제출 ${value.count}번` : `${day} · 제출 없음`;
}

function Legend() {
  return (
    <span className="flex items-center gap-2 text-[12px] text-mute">
      적음
      {/* 잔디와 같은 색을 쓰려고 index.css의 .react-calendar-heatmap 규칙을 그대로 빌려 온다. */}
      <svg aria-hidden viewBox="0 0 64 10" className="h-3 w-[77px]">
        <g className="react-calendar-heatmap">
          {[0, 1, 2, 3, 4].map((level) => (
            <rect key={level} x={level * 13.5} width={SQUARE} height={SQUARE} className={level ? `color-scale-${level}` : 'color-empty'} />
          ))}
        </g>
      </svg>
      많음
    </span>
  );
}

function Num({ children }) {
  return <span className="font-semibold text-ink">{children}</span>;
}

function Summary({ year, isThisYear, total, current, longest }) {
  if (!total) {
    return (
      <p className="mt-2 text-[14px] leading-6 text-ink-2">
        {isThisYear ? '올해는 아직 제출한 기록이 없어요. 문제를 풀고 제출하면 칸이 채워져요.' : `${year}년에는 제출한 기록이 없어요.`}
      </p>
    );
  }
  return (
    <p className="mt-2 text-[14px] leading-6 text-ink-2">
      {isThisYear ? '올해' : `${year}년`} 제출 <Num>{total.toLocaleString()}</Num>번
      {isThisYear && current > 1 && (
        <>
          {' · '}지금 <Num>{current}</Num>일 연속
        </>
      )}
      {longest > 1 && (
        <>
          {' · '}최장 연속 <Num>{longest}</Num>일
        </>
      )}
    </p>
  );
}

export default function ActivitySection({ source, className }) {
  const today = useMemo(() => new Date(), []);
  const activity = useMemo(() => summarizeActivity(source.data, today), [source.data, today]);
  const [year, setYear] = useState(() => today.getFullYear());
  const [picked, setPicked] = useState(null);
  const values = useMemo(() => yearValues(activity, year, today), [activity, year, today]);
  const summary = useMemo(() => yearSummary(activity, year), [activity, year]);
  const isThisYear = year === today.getFullYear();
  const ready = Boolean(source.data);
  const scrollRef = useRef(null);

  // 좁은 화면에서는 가로로 밀어 보므로, 올해는 오늘 근처가 먼저 보이게 맞춘다.
  // 화면을 돌리거나 줄여서 처음 스크롤이 생길 때도 한 번 맞춘다.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    const place = () => {
      const passed = isThisYear ? (differenceInCalendarDays(today, new Date(year, 0, 1)) + 21) / 366 : 0;
      el.scrollLeft = Math.max(0, passed * el.scrollWidth - el.clientWidth);
    };
    let scrollable = el.scrollWidth > el.clientWidth;
    if (scrollable) place();
    const observer = new ResizeObserver(() => {
      const next = el.scrollWidth > el.clientWidth;
      if (next && !scrollable) place();
      scrollable = next;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready, year, isThisYear, today]);

  const width = weekColumns(year) * (SQUARE + GUTTER) - (GUTTER - WEEKDAY_LABEL);

  let body;
  if (source.error && !ready) {
    body = <InlineError className="mt-5" title="잔디를 불러오지 못했어요" error={source.error} onRetry={source.reload} />;
  } else if (!ready) {
    body = <Loading />;
  } else {
    body = (
      <>
        <Summary year={year} isThisYear={isThisYear} total={summary.total} current={activity.current} longest={summary.longest} />
        <figure className="mt-5">
          <div ref={scrollRef} className="-mx-5 overflow-x-auto px-5 [scrollbar-width:thin] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            <div aria-hidden className="min-w-[760px] overflow-hidden lg:min-w-0 [&>svg]:block" style={{ aspectRatio: `${width} / ${DRAWN_HEIGHT}` }}>
              <CalendarHeatmap
                startDate={new Date(year - 1, 11, 31)}
                endDate={new Date(year, 11, 31)}
                values={values}
                gutterSize={GUTTER}
                showWeekdayLabels
                monthLabels={MONTHS}
                weekdayLabels={WEEKDAYS}
                classForValue={classFor}
                titleForValue={describe}
                onClick={(value) => value && setPicked(value)}
              />
            </div>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <span aria-live="polite" className="text-[12px] text-mute">
              {picked ? describe(picked) : '칸을 누르면 그날 제출한 횟수가 보여요.'}
            </span>
            <Legend />
          </figcaption>
        </figure>
      </>
    );
  }

  return (
    <section aria-labelledby="activity-heading" className={className}>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 id="activity-heading" className="text-[18px] font-semibold text-ink">
          잔디
        </h2>
        {activity.years.length > 1 && (
          <div role="group" aria-label="연도 고르기" className="flex flex-wrap gap-2">
            {activity.years.map((y) => (
              <Chip
                key={y}
                selected={y === year}
                onClick={() => {
                  setYear(y);
                  setPicked(null);
                }}
              >
                {y}
              </Chip>
            ))}
          </div>
        )}
      </div>
      {body}
    </section>
  );
}
