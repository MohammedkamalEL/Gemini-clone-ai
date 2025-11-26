const GeminiApi = async (prompt) => {
  // console.log(prompt);

  try {
    const response = await fetch("api/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    // console.log(error);
    return error;
  }
};

export default GeminiApi;
