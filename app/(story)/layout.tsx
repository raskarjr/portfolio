// Full-page storytelling takeovers: no sky, no site nav, no footer —
// a solid backdrop so the story is the only weather on the page.
export default function StoryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <main>{children}</main>;
}
