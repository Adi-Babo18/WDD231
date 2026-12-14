import spritePath from "../images/sprite.symbol.svg";

export function parkInfoTemplate(info) {
  return `
    <a href="/" class="hero-banner__title">${info.name}</a>
    <p class="hero-banner__subtitle">
      <span>${info.designation}</span>
      <span>${info.states}</span>
    </p>
  `;
}

export function mediaCardTemplate(info) {
  return `
    <div class="media-card">
      <a href="${info.link}">
        <img
          src="${info.image}"
          alt="${info.name}"
          class="media-card__img"
        />
        <h3 class="media-card__title">${info.name}</h3>
      </a>

      <p>${info.description}</p>
    </div>
  `;
}

function getMailingAddress(addresses) {
  return addresses.find((address) => address.type === "Mailing");
}

function getVoicePhone(numbers) {
  const voicePhone = numbers.find((number) => number.type === "Voice");

  return voicePhone ? voicePhone.phoneNumber : "Phone number unavailable";
}

export function footerTemplate(info) {
  const mailing = getMailingAddress(info.addresses);
  const voice = getVoicePhone(info.contacts.phoneNumbers);

  return `
    <section class="contact">
      <h3>Contact Info</h3>
      <h4>Mailing Address:</h4>
      <div>
        <p>${mailing.line1}</p>
        <p>
          ${mailing.city}, ${mailing.stateCode}
          ${mailing.postalCode}
        </p>
      </div>
      <h4>Phone:</h4>
      <p>${voice}</p>
    </section>
  `;
}

export function alertTemplate(alert) {
  let alertType = alert.category.toLowerCase();

  if (alert.category === "Park Closure") {
    alertType = "closure";
  }

  return `
    <li class="alert">
      <svg class="icon" aria-hidden="true">
        <use href="${spritePath}#alert-${alertType}"></use>
      </svg>
      <div>
        <h3 class="alert-${alertType}">
          ${alert.title}
        </h3>
        <p>${alert.description}</p>
      </div>
    </li>
  `;
}

export function visitorCenterTemplate(visitorCenter) {
  return `
    <li class="visitor-center">
      <h3>
        <a href="visitor-center.html?id=${visitorCenter.id}">
          ${visitorCenter.name}
        </a>
      </h3>
      <p>
        ${visitorCenter.description || "No description available."}
      </p>
      <p>
        <strong>Directions:</strong>
        ${visitorCenter.directionsInfo || "Directions unavailable."}
      </p>
    </li>
  `;
}

export function activityTemplate(activity) {
  return `
    <li class="activity">
      ${activity.name}
    </li>
  `;
}

export function iconTemplate(iconName) {
  return `
    <svg class="icon" aria-hidden="true">
      <use href="${spritePath}#${iconName}"></use>
    </svg>
  `;
}

export function vcTitleTemplate(name) {
  return `
    ${iconTemplate("ranger-station")}
    ${name}
  `;
}

export function vcInfoTemplate(data) {
  const image = data.images?.[0];

  const imageHTML = image
    ? `
      <figure>
        <img src="${image.url}" alt="${image.altText || data.name}" />
        <figcaption>
          ${image.caption || ""}
          <span>${image.credit || ""}</span>
        </figcaption>
      </figure>
    `
    : "";

  return `
    ${imageHTML}
    <p>${data.description || "No description available."}</p>
  `;
}

export function listTemplate(data, contentTemplate) {
  const html = (data || []).map(contentTemplate);

  return `<ul>${html.join("")}</ul>`;
}

function vcAddressTemplate(address) {
  if (!address) {
    return "<p>Address information is unavailable.</p>";
  }

  return `
    <section class="vc-address">
      <h3>${address.type} Address</h3>

      <address>
        ${address.line1 || ""}<br />
        ${address.city || ""}, 
        ${address.stateCode || ""} 
        ${address.postalCode || ""}
      </address>
    </section>
  `;
}

export function vcAddressesListTemplate(addresses) {
  const physical = addresses?.find(
    (address) => address.type === "Physical"
  );

  const mailing = addresses?.find(
    (address) => address.type === "Mailing"
  );

  return `
    ${vcAddressTemplate(physical)}
    ${mailing ? vcAddressTemplate(mailing) : ""}
  `;
}

export function vcAmenityTemplate(amenity) {
  return `<li>${amenity}</li>`;
}

export function vcDirectionsTemplate(directions) {
  return `
    <p>${directions || "Directions are unavailable."}</p>
  `;
}

export function vcContactsTemplate(contacts) {
  const email = contacts?.emailAddresses?.[0];
  const phone = contacts?.phoneNumbers?.find(
    (number) => number.type === "Voice"
  );

  return `
    <section class="vc-contact">
      <h3>Email Address</h3>

      ${
        email
          ? `<a href="mailto:${email.emailAddress}">
              ${email.emailAddress}
             </a>`
          : "<p>Email information is unavailable.</p>"
      }
    </section>

    <section class="vc-contact">
      <h3>Phone Number</h3>

      ${
        phone
          ? `<a href="tel:${phone.phoneNumber}">
              ${phone.phoneNumber}
             </a>`
          : "<p>Phone information is unavailable.</p>"
      }
    </section>
  `;
}

export function vcImageTemplate(image) {
  return `
    <li>
      <img
        src="${image.url}"
        alt="${image.altText || "Visitor center image"}"
      />
    </li>
  `;
}