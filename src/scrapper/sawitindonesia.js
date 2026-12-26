"use strict";

import Fetching from "./fetcher";
import * as cheerio from "cheerio";

const urlToFetching = "https://sawitindonesia.com/rubrik/artikel/";

export async function Scrapping_Data_Article({ show = 50 } = {}) {
  const response = await Fetching(urlToFetching, {
    bypass: true,
  });

  console.log("[Debug Trace / sawitindonesia.js]", response);

  if (!response.isHTML || response.status > 205) {
    console.log("Response Issues sawitindonesia.js ...");
    return {
      unknowing: true,
      length: 0,
      data: [],
    };
  }

  const $ = cheerio.load(response.data);
  let listArticle = [];
  $("article").each((i, el) => {
    const urlArticle = String($("a", el)?.eq(0)?.attr("href") || "").trim();
    listArticle.push({
      image: String(
        $("span[data-bgsrc]", el)?.eq(0)?.attr("data-bgsrc") || "",
      ).trim(),
      title: String($("h2 > a", el)?.eq(0)?.text() || "").trim(),
      description: String($("p", el)?.eq(0)?.text() || "").trim(),
      date: new Date(
        String($("time", el)?.eq(0)?.attr("datetime") || "").trim(),
      ),
      url: urlArticle,
      provider: (() => {
        try {
          return new URL(urlArticle).hostname;
        } catch {
          return "";
        }
      })(),
      from: "sawitindonesia",
    });
  });

  const listFilter = listArticle.filter(
    (item) => item.title !== "" && item.url !== "",
  );
  const convertToInt = !isNaN(parseInt(show)) ? parseInt(show) : show;

  console.log("[Debug Trace / sawitindonesia.js]", listFilter);

  return {
    total: listFilter.length,
    data: listFilter.slice(0, convertToInt),
  };
}
