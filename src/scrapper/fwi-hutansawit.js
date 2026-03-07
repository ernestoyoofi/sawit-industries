"use strict";

import Fetching from "./fetcher";
import * as cheerio from "cheerio";

const urlToFetching = "https://petahutan.fwi.or.id/web/entity/name?";

export async function Scrapping_Data_Hutansawit({
  location = "",
  page = 1,
  urlNow = "",
} = {}) {
  const searchUrl = new URLSearchParams({
    "DinamicEntitySearch[id]": "",
    "DinamicEntitySearch[group]": "",
    "DinamicEntitySearch[comp_name]": "",
    "DinamicEntitySearch[province]": location,
    url: "hutansawit",
    page: page,
  }).toString();
  const urlFetch = `${urlToFetching}${searchUrl}`;

  const response = await Fetching(urlFetch);

  console.log("[Debug Trace / fwi-hutansawit.js]", response);

  if (!response.isHTML || response.status > 205) {
    console.log("Response Issues fwi-hutansawit.js ...");
    return {
      unknowing: true,
      length: 0,
      data: [],
    };
  }

  const $ = cheerio.load(response.data);
  let listCompany = [];
  $("tbody > tr").each((_, el) => {
    const group = $(el).find("td").eq(1).text().trim();
    listCompany.push({
      id: $(el).eq(0).attr("data-key"),
      company: $(el).find("td").eq(2).text().trim(),
      group: group.replace("(not set)", "") || null,
      province: $(el).find("td").eq(3).text().trim(),
      read: `https://petahutan.fwi.or.id/web/entity/read/hutansawit/${$(el).eq(0).attr("data-key")}`,
    });
  });

  const listCompanyFiltered = listCompany.filter((item) => item.company !== "");

  const searchQuery =
    listCompanyFiltered.length > 19
      ? {
          location,
          page: page + 1,
        }
      : null;

  console.log("[Debug Trace / fwi-hutansawit.js]", listCompanyFiltered);

  return {
    total: listCompanyFiltered.length,
    is_next: listCompanyFiltered.length > 19,
    query: searchQuery,
    query_url: searchQuery
      ? `${urlNow ? new URL("/api/get-company?", urlNow).href : "/api/get-company?"}${new URLSearchParams(searchQuery).toString()}`
      : null,
    data: listCompanyFiltered,
  };
}
