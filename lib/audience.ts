/** The same measurement, its address cut before « ? » or « # ». */
export function withoutQuery<E extends { url: string }>(event: E): E {
  return { ...event, url: event.url.replace(/[?#].*$/, "") };
}
