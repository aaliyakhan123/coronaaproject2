console.log("✅ Script connected");

const btn = document.getElementById("fetchBtn");
const inputElement = document.getElementById("countryInput");

btn.addEventListener("click", getData);

function getData() {
  const country = inputElement.value.trim();
  if (!country) {
    alert("Please enter a country name!");
    return;
  }

  console.log("Fetching data for:", country);

  fetch(`https://covid-193.p.rapidapi.com/statistics?country=${country}`, {
    method: "GET",
    headers: {
      "x-rapidapi-host": "covid-193.p.rapidapi.com",
      "x-rapidapi-key": "454edf1445msh6661a5c9cdd229dp1e5aaejsn1f284afc67f1",
    },
  })
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((json) => {
      console.log("API Response:", json);

      if (!json.response || json.response.length === 0) {
        alert("No data found for this country.");
        return;
      }

      const data = json.response[0];

      document.getElementById("activeCases").textContent =
        data.cases.active || "—";
      document.getElementById("newCases").textContent =
        data.cases.new || "—";
      document.getElementById("recoveredCases").textContent =
        data.cases.recovered || "—";
      document.getElementById("totalCases").textContent =
        data.cases.total || "—";
      document.getElementById("totalDeaths").textContent =
        data.deaths.total || "—";
      document.getElementById("totalTests").textContent =
        data.tests.total || "—";
    })
    .catch((err) => {
      console.error("❌ Error fetching data:", err);
      alert("Something went wrong. Check the console for details.");
    });
}
