import spritePath from "../images/sprite.symbol.svg";
import setHeaderFooter from "./setHeaderFooter.mjs";
import {
  getParkData,
  getParkVisitorCenterDetails,
} from "./parkService.mjs";

import {
  vcTitleTemplate,
  vcInfoTemplate,
  listTemplate,
  vcAddressesListTemplate,
  vcAmenityTemplate,
  vcDirectionsTemplate,
  vcContactsTemplate,
  vcImageTemplate,
  iconTemplate,
} from "./templates.mjs";

function getParam(param) {
  const params = new URLSearchParams(location.search);
  return params.get(param);
}

function setSvgPaths() {
  const icons = document.querySelectorAll("use[data-icon]");
  icons.forEach((icon) => {
    const iconName = icon.dataset.icon;
    icon.setAttribute(
      "href",
      `${spritePath}#${iconName}`
    );
  });
}

function displayVisitorCenter(data) {
  document.querySelector(".vc-name").innerHTML =
    vcTitleTemplate(data.name);
  document.querySelector(".vc-info").innerHTML =
    vcInfoTemplate(data);
  document.querySelector("#vc-addresses").innerHTML =
    vcAddressesListTemplate(data.addresses);
  document.querySelector("#vc-directions").innerHTML =
    vcDirectionsTemplate(data.directionsInfo);
  document.querySelector("#vc-amenities").innerHTML =
    listTemplate(data.amenities, vcAmenityTemplate);
  document.querySelector("#vc-contacts").innerHTML =
    vcContactsTemplate(data.contacts);
  document.querySelector("#vc-gallery-list").innerHTML =
    listTemplate(data.images, vcImageTemplate);
}

function displayStaticIcons() {
  const iconElements = document.querySelectorAll("[data-icon]");
  iconElements.forEach((element) => {
    element.innerHTML = iconTemplate(
      element.dataset.icon
    );
  });
}

async function init() {
  try {
    const parkData = await getParkData();
    const visitorCenterID = getParam("id");

    if (!visitorCenterID) {
      throw new Error("No visitor center ID was provided.");
    }

    const visitorCenterData =
      await getParkVisitorCenterDetails(visitorCenterID);

    setHeaderFooter(parkData);
    displayStaticIcons();
    setSvgPaths();
    displayVisitorCenter(visitorCenterData);

    document.title =
      `${visitorCenterData.name} | ${parkData.fullName}`;
  } catch (error) {
    console.error(error);

    document.querySelector(".vc-name").textContent = "Vistor Center Not Found";
  }
}

init();