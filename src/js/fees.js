import { getParkData } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";

function displayFees(data) {
  const feesContainer = document.querySelector("#entrance-fees");
  const passesContainer = document.querySelector("#entrance-passes");
  if (!data.entranceFees || data.entranceFees.length === 0) {
    feesContainer.innerHTML =
      "<p>No entrance fee information is available.</p>";
  } else {
    feesContainer.innerHTML = data.entranceFees
      .map(
        (fee) => `
          <article class="fee-card">
            <h3>${fee.title}</h3>
            <p><strong>Cost:</strong> $${fee.cost}</p>
            <p>${fee.description}</p>
          </article>
        `
      )
      .join("");
  }

  if (!data.entrancePasses || data.entrancePasses.length === 0) {
    passesContainer.innerHTML =
      "<p>No pass information is available.</p>";
  } else {
    passesContainer.innerHTML = data.entrancePasses
      .map(
        (pass) => `
          <article class="fee-card">
            <h3>${pass.name}</h3>
            <p><strong>Cost:</strong> $${pass.cost}</p>
            <p>${pass.description}</p>
          </article>
        `
      )
      .join("");
  }
}

async function init() {
  try {
    const parkData = await getParkData();
    setHeaderFooter(parkData);
    displayFees(parkData);
    document.title = `Fees and Passes | ${parkData.fullName}`;
  } catch (error) {
    console.error(error);
    document.querySelector("#entrance-fees").innerHTML =
      "<p>Fee information could not be loaded.</p>";

    document.querySelector("#entrance-passes").innerHTML =
      "<p>Pass information could not be loaded.</p>";
  }
}

init();