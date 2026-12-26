"use strict";

import Fetching from "./fetcher";
import * as cheerio from "cheerio";

const urlToFetching = "https://www.infosawit.com";

export async function Scrapping_Data_Article({ show = 50 } = {}) {
  const response = await Fetching(urlToFetching, {
    bypass: true,
  });

  console.log("[Debug Trace / infosawit.js]", response);

  if (!response.isHTML || response.status > 205) {
    console.log("Response Issues infosawit.js ...");
    return {
      unknowing: true,
      length: 0,
      data: [],
    };
  }

  const $ = cheerio.load(response.data);
  let listArticle = [];
  $("#gmr-main-load > article").each((i, el) => {
    const urlArticle = String(
      $("h2 > a", el)?.eq(0)?.attr("href") || "",
    ).trim();
    listArticle.push({
      image: String($("img", el)?.eq(0)?.attr("src") || "")
        .trim()
        .replace("-300x300", ""),
      title: String($("h2 > a", el)?.eq(0)?.text() || "").trim(),
      description: String($("p", el)?.eq(0)?.text() || "")
        .trim()
        .replace(" [Baca Selengkapnya]", "")
        .trim(),
      date: new Date(
        String(
          $(".entry-date.published", el)?.eq(0)?.attr("datetime") || "",
        ).trim(),
      ),
      url: urlArticle,
      provider: (() => {
        try {
          return new URL(urlArticle).hostname;
        } catch {
          return "";
        }
      })(),
      from: "infosawit",
    });
  });

  console.log("[Debug Trace / infosawit.js]", listArticle);

  const listFilter = listArticle.filter(
    (item) => item.title !== "" && item.url !== "",
  );
  const convertToInt = !isNaN(parseInt(show)) ? parseInt(show) : show;
  return {
    total: listFilter.length,
    data: listFilter.slice(0, convertToInt),
  };
}
