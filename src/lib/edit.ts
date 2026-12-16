/**
 * Site Studio hooks.
 *
 * In `astro dev` these add data-edit-* attributes that tell Site Studio which
 * text, photo, list or section on the page comes from which field in
 * src/data/*.json, so it can be edited by clicking it. A ref looks like
 * 'home:hero.title' (file key from site-studio.json, then the path inside it).
 *
 * Production builds get nothing: every helper returns {} outside dev.
 */
const on = import.meta.env.DEV;

/**
 * The element's whole text is one field. `kind` 'panel' opens the field in
 * Site Studio's side panel instead of editing in place (for text that's
 * combined with other things, like "Call (803) 822-9843").
 */
export const edit = (ref: string, kind?: 'rich' | 'panel') =>
  on ? { 'data-edit': ref, ...(kind ? { 'data-edit-kind': kind } : {}) } : {};

/** A photo that can be replaced. */
export const editImage = (ref: string) => (on ? { 'data-edit-image': ref } : {});

/** A list: Site Studio offers "Add" for it. */
export const editList = (ref: string) => (on ? { 'data-edit-list': ref } : {});

/** One entry in a list: Site Studio offers move, copy and delete for it. */
export const editItem = (ref: string) => (on ? { 'data-edit-item': ref } : {});

/** A whole section of a page: Site Studio offers move and hide for it. */
export const editSection = (ref: string) => (on ? { 'data-edit-section': ref } : {});
