import axios from "axios";

export default async function Fetching(url, options = {}) {
  try {
    const response = await axios.request({
      ...options,
      url: url,
      // timeout: 8000,
    });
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
