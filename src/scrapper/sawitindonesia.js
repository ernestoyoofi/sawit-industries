"use strict";

import Fetching from "./fetcher";
import * as cheerio from "cheerio";

const urlToFetching = "https://sawitindonesia.com/rubrik/artikel/";

export async function Scrapping_Data_Article({ show = 50 } = {}) {
  const response = await Fetching(urlToFetching);

  if (!response.isHTML || response.status > 205) {
    return {
      unknowing: true,
    };
  }

  const $ = cheerio.load(response.data);
  let listArticle = [];
  $(".block-content article").each((i, el) => {
    const urlArticle = String(
      $("h2 > a", el)?.eq(0)?.attr("href") || "",
    ).trim();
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
      provider: new URL(urlArticle).hostname,
      from: "sawitindonesia",
    });
  });

  const listFilter = listArticle.filter(
    (item) => item.title !== "" && item.url !== "",
  );
  const convertToInt = !isNaN(parseInt(show)) ? parseInt(show) : show;

  return {
    total: listFilter.length,
    data: listFilter.slice(0, convertToInt),
  };
}
