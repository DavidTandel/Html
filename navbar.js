// navbar.js
export class MyNavbar extends HTMLElement {
  constructor() {
    super();

    // Load the template from navbar.html
    fetch("navbar.html")
      .then(res => res.text())
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        const template = doc.getElementById("navbar-template");
        const content = template.content.cloneNode(true);

        const shadow = this.attachShadow({ mode: "open" });
        shadow.appendChild(content);

        // Add Bootstrap JS bundle
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js";
        shadow.appendChild(script);
      });
  }
}

customElements.define("my-navbar", MyNavbar);
