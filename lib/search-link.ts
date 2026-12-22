/** On the list page, the header's magnifier leads here: the search field takes the focus. */
export const SEARCH_HASH = "#chercher";
export const SEARCH_PATH = `/recettes${SEARCH_HASH}` as const;
/** Sent when the reader is on the list already: the address would not change. */
export const SEARCH_EVENT = "epure:chercher";
