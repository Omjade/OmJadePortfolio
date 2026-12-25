// The first page of this visit and the site it came from. Kept in the open page's memory only (no cookie, no storage),
// and sent only when the visitor sends a form, so a lead shows where it began.
let arrival: { first_page: string; came_from: string } | null = null;
export const setArrival = (page: string, from: string) => { arrival = { first_page: page.slice(0, 200), came_from: from.slice(0, 100) || "direct" }; };
export const getArrival = () => arrival ?? {};
