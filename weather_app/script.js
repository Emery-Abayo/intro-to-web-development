
weather();

const apiURL = "/api/weather";

    // Function to fetch and display data
    async function fetchData() {
      try {
        const response = await fetch(apiURL);   // Get data from API
        const data = await response.json();     // Convert to JSON

        const container = document.getElementById("data-container");
        container.innerHTML = ""; // clear "Loading..."

        // Loop through the data and add to the page
        data.forEach(user => {
          const div = document.createElement("div");
          div.className = "item";
          div.innerHTML = `<strong>${user.name}</strong> — ${user.email}`;
          container.appendChild(div);
        });
      } catch (error) {
        document.getElementById("data-container").innerText = "Error loading data.";
        console.error("Fetch error:", error);
      }
    }

    // Call the function when page loads
    fetchData();