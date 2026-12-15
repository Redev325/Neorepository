"use strict";

module.exports = function neoSearch(req, res) {
  const raw = typeof req.query?.q === "string" ? req.query.q.trim() : "";
  const query = raw.slice(0, 250);
  if (!query) return res.status(400).send("Missing ?q=");

  res.setHeader("Cache-Control", "no-store");
  return res.redirect(302, "/Explore?q=" + encodeURIComponent(query));
};
