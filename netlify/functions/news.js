export const handler = async (event) => {
  const {
    category = "general",
    country = "us",
    page = 1,
    pageSize = 6,
  } = event.queryStringParameters || {};
  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "GNEWS_API_KEY missing in .env file" }),
    };
  }

  const cleanCategory = category.toLowerCase();
  const url = `https://gnews.io/api/v4/top-headlines?category=${cleanCategory}&lang=en&country=${country}&max=${pageSize}&page=${page}&apikey=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
