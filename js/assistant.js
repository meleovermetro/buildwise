
(function initAssistant() {
  const form = document.getElementById("assistant-form");
  const input = document.getElementById("assistant-input");
  const messages = document.getElementById("assistant-messages");
  const suggestions = document.getElementById("assistant-suggestions");

  if (!form || !input || !messages) return;

  function addMessage(role, content, build = null) {
    const wrapper = document.createElement("div");
    wrapper.className = `assistant-message ${role}`;

    const avatar = document.createElement("span");
    avatar.className = "assistant-avatar";
    avatar.textContent = role === "bot" ? "AI" : "TI";

    const container = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = role === "bot" ? "BUILDWISE AI" : "Ti";

    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    paragraph.style.whiteSpace = "pre-wrap";

    container.appendChild(title);
    container.appendChild(paragraph);

    if (build && Object.keys(build).length > 0) {
      const applyButton = document.createElement("button");

      applyButton.type = "button";
      applyButton.className = "assistant-apply";
      applyButton.textContent = "Primijeni u 3D Builderu";

      applyButton.addEventListener("click", () => {
        window.dispatchEvent(
          new CustomEvent("buildwise:apply-build", {
            detail: build
          })
        );

        applyButton.disabled = true;
        applyButton.textContent = "Primijenjeno";

        addMessage(
          "bot",
          "Odabrane komponente su poslane u 3D Builder. Provjeri kompatibilnost sklopa."
        );
      });

      container.appendChild(applyButton);
    }

    wrapper.appendChild(avatar);
    wrapper.appendChild(container);

    messages.appendChild(wrapper);
    messages.scrollTop = messages.scrollHeight;

    return { wrapper, paragraph };
  }

  async function handleMessage(message) {
    addMessage("user", message);

    const loading = addMessage("bot", "BuildBot razmišlja...");

    const sendButton = form.querySelector('button[type="submit"]');

    if (sendButton) sendButton.disabled = true;

    try {
      const catalog = window.BUILDWISE_DATA || {};

      const currentBuild =
        window.BUILDWISE_BUILDER?.getBuild() || {};

      const compatibility =
        window.BUILDWISE_BUILDER?.getCompatibility() || {};

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message,
          pcBuild: {
            ...currentBuild,
            compatibility
          },
          catalog
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "AI server error");
      }

      loading.wrapper.remove();

      addMessage(
        "bot",
        result.answer || "BuildBot nije vratio odgovor.",
        result.build
      );

    } catch (error) {
      console.error("BuildBot error:", error);

      loading.paragraph.textContent =
        "Ne mogu se povezati s AI servisom. Provjeri server i pokušaj ponovo.";
    }

    if (sendButton) sendButton.disabled = false;

    messages.scrollTop = messages.scrollHeight;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const message = input.value.trim();

    if (!message) return;

    input.value = "";
    handleMessage(message);
  });

  if (suggestions) {
    suggestions.addEventListener("click", event => {
      const button = event.target.closest("[data-prompt]");

      if (!button) return;

      input.value = button.dataset.prompt;
      form.requestSubmit();
    });
  }
})();
