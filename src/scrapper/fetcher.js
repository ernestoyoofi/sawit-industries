import "../lib/dotenv";
import axios from "axios";

const defaultHeaders = {
  accept: "*/*",
  "accept-encoding": "gzip, deflate, br",
  "accept-language": "en-US,en;q=0.9",
  "sec-ch-ua": `"Chromium";v="138", "Google Chrome";v="138", "Not=A?Brand";v="99"`,
  "sec-ch-ua-mobile": "?0",
  "sec-ch-ua-platform": '"Windows"',
  "sec-fetch-dest": "empty",
  "sec-fetch-mode": "cors",
  "sec-fetch-site": "same-origin",
  "sec-fetch-user": "?1",
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
};

export default async function Fetching(url, options = {}) {
  const urlProxy = String(process.env.API_PROXY || "");
  try {
    const response = await axios.request({
      ...options,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
        ...(options?.bypass ? {} : defaultHeaders),
        ...(options?.headers || {}),
      },
      url: options?.bypass ? (!!urlProxy ? `${urlProxy}${url}` : url) : url,
      timeout: 9000,
    });
    // console.log("Fetcher:", response);
    return {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      isHTML: response.headers["content-type"].includes("text/html"),
      isJSON: response.headers["content-type"].includes("application/json"),
      data: response.data,
    };
  } catch (e) {
    const response = e.response;
    // console.log("Fetcher:", response);
    if (response) {
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        isHTML: response.headers["content-type"].includes("text/html"),
        isJSON: response.headers["content-type"].includes("application/json"),
        data: response.data,
      };
    }
    return {
      status: -5,
      statusText: "Internal Server Error",
      headers: {},
      isHTML: false,
      isJSON: false,
      data: null,
    };
  }
}
