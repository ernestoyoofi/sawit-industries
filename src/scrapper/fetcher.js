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

const RETRYABLE_STATUS = new Set([408, 429, 500, 502, 503, 504]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function normalize(response) {
  const contentType = String(response.headers?.["content-type"] || "");
  return {
    status: response.status,
    statusText: response.statusText || "",
    headers: response.headers || {},
    isHTML: contentType.includes("text/html"),
    isJSON: contentType.includes("application/json"),
    data: response.data ?? null,
  };
}

export default async function Fetching(url, options = {}) {
  const urlProxy = String(process.env.API_PROXY || "");
  const { bypass, retries = 2, timeout = 30000, ...requestOptions } = options;
  const targetUrl = bypass ? (urlProxy ? `${urlProxy}${url}` : url) : url;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await axios.request({
        ...requestOptions,
        headers: {
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
          ...(bypass ? {} : defaultHeaders),
          ...(options?.headers || {}),
        },
        url: targetUrl,
        // Lewat HTTP proxy upstream sering lambat; 9s terlalu ketat.
        // 30s + retry untuk error sementara (429/5xx/network) jauh lebih masuk akal.
        timeout,
        maxRedirects: 5,
        decompress: true,
        // Jangan batasi ukuran secara agresif (axios default -1 = tanpa batas);
        // tetapkan plafon besar saja agar gambar/halaman besar tidak gagal.
        maxContentLength: requestOptions.maxContentLength ?? 25 * 1024 * 1024,
        maxBodyLength: requestOptions.maxBodyLength ?? 25 * 1024 * 1024,
        validateStatus: () => true,
      });
      const result = normalize(response);
      if (RETRYABLE_STATUS.has(result.status) && attempt < retries) {
        await sleep(500 * 2 ** attempt + Math.random() * 250);
        continue;
      }
      return result;
    } catch (e) {
      const retryable =
        e.code === "ECONNABORTED" ||
        [
          "ECONNRESET",
          "ETIMEDOUT",
          "ENOTFOUND",
          "EAI_AGAIN",
          "ERR_NETWORK",
        ].includes(e.code);
      if (retryable && attempt < retries) {
        await sleep(500 * 2 ** attempt + Math.random() * 250);
        continue;
      }
      if (e.response) return normalize(e.response);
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
}
