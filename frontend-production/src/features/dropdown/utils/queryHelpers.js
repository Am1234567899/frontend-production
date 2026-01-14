
// Serialize dropdown query parameters-------------->
export function serializeDropdownParams(params = {}) {
  const { url, page, page_size, search } = params;
  return { url: url?.trim() || '', page: Number(page) || 1, page_size: Number(page_size) || 15, search: search?.trim() || '' };
}
