import { g as getCollection } from './_astro_content_BB1jjXQv.mjs';

async function getAllPosts() {
  return await getCollection("post", ({ data }) => {
    return !data.draft ;
  });
}
async function getTagMeta(tag) {
  const tagEntries = await getCollection("tag", (entry) => {
    return entry.id === tag;
  });
  return tagEntries[0];
}
function getAllTags(posts) {
  return posts.flatMap((post) => [...post.data.tags]);
}
function getUniqueTags(posts) {
  return [...new Set(getAllTags(posts))];
}
function getUniqueTagsWithCount(posts) {
  return [
    ...getAllTags(posts).reduce(
      (acc, t) => acc.set(t, (acc.get(t) ?? 0) + 1),
      /* @__PURE__ */ new Map()
    )
  ].sort((a, b) => b[1] - a[1]);
}

export { getUniqueTags as a, getTagMeta as b, getUniqueTagsWithCount as c, getAllPosts as g };
