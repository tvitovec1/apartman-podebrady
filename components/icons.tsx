export type IconName = "pin" | "wifi" | "balcony" | "snow" | "kitchen" | "heart" | "arrow" | "star" | "check" | "train" | "river" | "coffee" | "close" | "chevron" | "pavilion" | "leaf" | "moon" | "suitcase";

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    wifi: <><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/></>,
    balcony: <><path d="M5 21V10h14v11M3 15h18M8 15v6m8-6v6M7 10V5h10v5"/></>,
    snow: <><path d="M12 2v20M4 7l16 10M4 17 20 7M8 4l4 3 4-3M8 20l4-3 4 3"/></>,
    kitchen: <><path d="M5 3v18M19 3v18M5 8h14M8 12h3M15 12h1"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    train: <><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M8 21l2-3m6 0 2 3M8 8h8M8 13h.01M16 13h.01"/></>,
    river: <><path d="M3 8c3-2 5 2 8 0s5 2 10 0M3 13c3-2 5 2 8 0s5 2 10 0M3 18c3-2 5 2 8 0s5 2 10 0"/></>,
    coffee: <><path d="M4 8h13v6a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V8Z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2M8 3v2m4-2v2"/></>,
    close: <><path d="M5 5l14 14M19 5 5 19"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    pavilion: <><path d="M4 10h16M6 10V7l6-4 6 4v3M7 10v9m5-9v9m5-9v9M4 21h16"/></>,
    leaf: <><path d="M20 4C10 4 5 9 5 17c5 1 12-2 15-13Z"/><path d="M4 21c3-6 7-9 12-12"/></>,
    moon: <><path d="M19 15.5A8 8 0 0 1 8.5 5a8 8 0 1 0 10.5 10.5Z"/><path d="m18 4 .5 1.2L20 6l-1.5.8L18 8l-.5-1.2L16 6l1.5-.8Z"/></>,
    suitcase: <><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M8 11v5m8-5v5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
