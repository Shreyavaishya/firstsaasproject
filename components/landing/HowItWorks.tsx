import { CheckIcon } from "./icons";
import { card, sectionTitle } from "./ui";
import styles from "./HowItWorks.module.css";

const PLATFORMS = ["Instagram", "Reels", "YouTube", "X"];

function AddVisual() {
  return <div className={styles.stage}>
    <div className={styles.file}>
      <span className={styles.thumbnail}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m3 17 6-5 4 4 3-3 5 5"/></svg></span>
      <div className={styles.fileBody}><span>Uploading media</span><div className={styles.track}><i className={styles.upload}/></div></div>
      <span className={styles.check}><CheckIcon className="h-4 w-4" /></span>
    </div>
  </div>;
}
function PickVisual() {
  return <div className={styles.stage}><div className={styles.platforms}>{PLATFORMS.map((name,i)=><span key={name} className={`${styles.platform} ${styles[`platform${i}`]}`}><span className={styles.dot}/>{name}</span>)}</div></div>;
}
function DownloadVisual() {
  return <div className={styles.stage}><div className={styles.compare}>
    <div className={styles.barRow}><span>Original</span><div className={styles.track}><i className={styles.original}/></div></div>
    <div className={styles.barRow}><span>Pixora</span><div className={styles.track}><i className={styles.compress}/></div></div>
    <div className={styles.done}><CheckIcon className="h-3.5 w-3.5"/> Ready to download</div>
  </div></div>;
}

const steps = [
  { n: "1", title: "Add your photo or video", text: "Images up to 10 MB and videos up to 40 MB on the free plan.", visual: <AddVisual /> },
  { n: "2", title: "Pick the platform", text: "Instagram, Reels and Stories, YouTube, X and more, cropped around your subject.", visual: <PickVisual /> },
  { n: "3", title: "Download and post", text: "Get the exact size each platform wants, or grab every size in one zip. Videos come out smaller, with the saving shown.", visual: <DownloadVisual /> },
];

export default function HowItWorks() {
  return <section id="how-it-works" className="px-6 py-20">
    <h2 className={`text-center ${sectionTitle}`}>How it works</h2>
    <div className={`${card} mx-auto mt-12 grid max-w-5xl divide-y divide-line overflow-hidden md:grid-cols-3 md:divide-x md:divide-y-0`}>
      {steps.map(s => <div key={s.n} className="flex min-w-0 flex-col p-6">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-soft text-xs font-semibold text-brand-strong tabular-nums">{s.n}</span>
        <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
        <p className="mt-1.5 text-sm text-ink-2">{s.text}</p>
        <div aria-hidden="true" className="mt-auto pt-6">{s.visual}</div>
      </div>)}
    </div>
  </section>;
}


