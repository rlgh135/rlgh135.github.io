import { useEffect, useRef, useState } from "react";
import { voyagerStories } from "../data/voyagerStories";

export function OutcomeStories({ stories = voyagerStories, projectName = "CUSTOMER VOYAGER" }: { stories?: typeof voyagerStories; projectName?: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const story = selected === null ? null : stories[selected];

  useEffect(() => {
    if (selected === null) return;
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previous;
      trigger.current?.focus();
    };
  }, [selected]);

  return (
    <div className="outcome-stories">
      <p className="eyebrow">문제 해결 기록 · {String(stories.length).padStart(2, "0")}</p>
      {stories.map((item, index) => (
        <button className="story-trigger" key={item.slug} onClick={(event) => {
          trigger.current = event.currentTarget;
          setSelected(index);
        }}>
          <span><small>0{index + 1}</small>{item.label}</span>
          <span className="story-action">성과 자세히 보기 ↗</span>
        </button>
      ))}
      <dialog ref={dialog} className="story-dialog" aria-labelledby="story-title" onCancel={() => setSelected(null)} onClick={(event) => {
        if (event.target === event.currentTarget) setSelected(null);
      }}>
        {story && <>
          <div className="story-toolbar"><span>{projectName} / ENGINEERING NOTES</span><button autoFocus onClick={() => setSelected(null)} aria-label="상세 글 닫기">닫기 ×</button></div>
          <article className="story-article">
            <p className="eyebrow">문제 해결 기록</p>
            <h2 id="story-title">{story.title}</h2>
            <div className="story-metrics">{story.metrics.map((metric) => <div key={metric.label}><span>{metric.label}</span><p>{metric.before}</p><strong>→ {metric.after}</strong></div>)}</div>
            <div className="story-summary"><h3>요약</h3><p>{story.summary}</p></div>
            {story.sections.map(([title, body], index) => <section key={title}>
              <h3>{title}</h3>
              {body.split("\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {index === 1 && story.code && <pre><code>{story.code}</code></pre>}
            </section>)}
            <a className="story-source" href={`https://velog.io/@rlgh135/${story.slug}`} target="_blank" rel="noreferrer">Velog 기록 원문 보기 ↗</a>
          </article>
        </>}
      </dialog>
    </div>
  );
}
