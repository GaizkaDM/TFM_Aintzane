/**
 * APP.JS — Motor del libro-juego interactivo
 *
 * Gestiona:
 *  - Estado del juego (nodo actual, merienda, historial)
 *  - Renderizado dinámico de cada sección narrativa
 *  - Evaluación condicional según la merienda elegida
 *  - Transiciones animadas entre secciones
 *  - Starfield de fondo
 *  - Confetti en finales exitosos
 */

(function () {
  "use strict";

  /* ==========================================================
     CONSTANTS & DOM REFERENCES
     ========================================================== */
  const START_NODE = "cap1_patio";

  const SNACK_NAMES = {
    patatas: "🥔 Patatas fritas",
    galletas: "🍪 Galletas",
    queso: "🧀 Queso con fuet",
    gominolas: "🍬 Gominolas",
  };

  // Approximate progress percentage for each node
  const PROGRESS_MAP = {
    cap1_patio: 5,
    fin_ayudar_patio: 100,
    cap2_comedor: 20,
    warn_gominolas: 22,
    cap3_cocina: 40,
    cap4a_correr: 55,
    fin_calambre: 100,
    cap4a_parar: 70,
    cap4b_esconderse: 65,
    desenlace_galletas: 100,
    desenlace_fuerza: 85,
    fin_fuerza_bruta: 100,
    exito_cuchara: 100,
  };

  const dom = {
    storyCard: document.getElementById("storyCard"),
    chapterIcon: document.getElementById("chapterIcon"),
    chapterTitle: document.getElementById("chapterTitle"),
    storyText: document.getElementById("storyText"),
    optionsContainer: document.getElementById("optionsContainer"),
    optionsLabel: document.getElementById("optionsLabel"),
    actionButtons: document.getElementById("actionButtons"),
    finalBadge: document.getElementById("finalBadge"),
    snackIndicator: document.getElementById("snackIndicator"),
    snackValue: document.getElementById("snackValue"),
    progressBar: document.getElementById("progressBar"),
    transitionOverlay: document.getElementById("transitionOverlay"),
    starfield: document.getElementById("starfield"),
  };

  /* ==========================================================
     GAME STATE
     ========================================================== */
  const state = {
    currentNodeId: START_NODE,
    merienda: null,
    history: [],
  };

  /* ==========================================================
     STARFIELD GENERATOR
     ========================================================== */
  function createStarfield(count = 60) {
    dom.starfield.innerHTML = "";
    const hues = [30, 35, 40, 45, 25]; // warm golden-amber range
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("div");
      dot.classList.add("star");
      const size = Math.random() * 4 + 2;
      const hue = hues[Math.floor(Math.random() * hues.length)];
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.background = `hsl(${hue}, 60%, 70%)`;
      dot.style.setProperty("--duration", `${Math.random() * 4 + 3}s`);
      dot.style.setProperty("--max-opacity", `${Math.random() * 0.12 + 0.04}`);
      dot.style.animationDelay = `${Math.random() * 6}s`;
      dom.starfield.appendChild(dot);
    }
  }

  /* ==========================================================
     CONFETTI (success endings)
     ========================================================== */
  function launchConfetti(count = 50) {
    const colors = ["#e8853a", "#3aab9e", "#c5a24d", "#5aad5a", "#d94e4e", "#f4c76b"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.classList.add("confetti-piece");
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration = `${Math.random() * 2 + 2}s`;
      piece.style.animationDelay = `${Math.random() * 1.5}s`;
      piece.style.width = `${Math.random() * 6 + 4}px`;
      piece.style.height = `${Math.random() * 10 + 5}px`;
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }

  /* ==========================================================
     TRANSITION HELPERS
     ========================================================== */
  function transitionTo(callback) {
    dom.transitionOverlay.classList.add("active");
    setTimeout(() => {
      callback();
      window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => {
        dom.transitionOverlay.classList.remove("active");
      }, 100);
    }, 350);
  }

  /* ==========================================================
     RENDER ENGINE
     ========================================================== */
  function renderNode(nodeId) {
    const node = STORY_DATA[nodeId];
    if (!node) {
      console.error(`Node not found: ${nodeId}`);
      return;
    }

    state.currentNodeId = nodeId;

    // --- Auto-evaluate snack condition ---
    if (node.autoEvaluar) {
      renderSnackEvaluation(node);
      return;
    }

    // --- Progress bar ---
    const progress = PROGRESS_MAP[nodeId] || 50;
    dom.progressBar.style.width = `${progress}%`;

    // --- Card class ---
    dom.storyCard.className = "story-card";
    if (node.esFinal && node.esExito) dom.storyCard.classList.add("final-success");
    else if (node.esFinal && !node.esExito) dom.storyCard.classList.add("final-fail");

    // --- Icon ---
    dom.chapterIcon.textContent = node.icono || "";

    // --- Title ---
    dom.chapterTitle.textContent = node.titulo;

    // --- Narrative paragraphs (stagger animation) ---
    dom.storyText.innerHTML = "";
    let paraIndex = 0;
    node.texto.forEach((p) => {
      // Split on double newlines to create sub-paragraphs
      const subParagraphs = p.split("\n\n");
      subParagraphs.forEach((sub) => {
        const el = document.createElement("p");
        el.classList.add("story-paragraph");
        // Handle single newlines as <br>
        el.innerHTML = sub.replace(/\n/g, "<br>");
        el.style.animationDelay = `${paraIndex * 0.12}s`;
        dom.storyText.appendChild(el);
        paraIndex++;
      });
    });

    // --- Mensaje final (end-of-story message from the book) ---
    if (node.mensajeFinal) {
      const msgEl = document.createElement("p");
      msgEl.classList.add("story-paragraph", "final-message");
      msgEl.textContent = node.mensajeFinal;
      msgEl.style.animationDelay = `${paraIndex * 0.12}s`;
      dom.storyText.appendChild(msgEl);
    }

    // --- Final badge ---
    dom.finalBadge.style.display = "none";
    if (node.esFinal) {
      dom.finalBadge.style.display = "block";
      if (node.esExito) {
        dom.finalBadge.className = "final-badge success";
        dom.finalBadge.textContent = "🎉 ¡Has escapado!";
        setTimeout(() => launchConfetti(60), 500);
      } else {
        dom.finalBadge.className = "final-badge fail";
        dom.finalBadge.textContent = "💀 Fin de la historia";
      }
    }

    // --- Options ---
    renderOptions(node);

    // --- Snack indicator ---
    updateSnackIndicator();
  }

  function renderOptions(node) {
    // Clear previous options (keep the label)
    const label = dom.optionsLabel;
    dom.optionsContainer.innerHTML = "";
    dom.optionsContainer.appendChild(label);

    // Clear action buttons
    dom.actionButtons.innerHTML = "";
    dom.actionButtons.style.display = "none";

    if (node.opciones && node.opciones.length > 0) {
      label.textContent = "¿Qué decides?";

      node.opciones.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn");
        btn.textContent = opt.texto;
        btn.style.animationDelay = `${(node.texto.length * 0.15) + (i * 0.12)}s`;
        btn.setAttribute("id", `option-${node.id}-${i}`);

        btn.addEventListener("click", () => handleChoice(opt));
        dom.optionsContainer.appendChild(btn);
      });
    } else {
      label.textContent = "";
    }

    // Final screens always get restart + back
    if (node.esFinal || (node.opciones && node.opciones.length === 0 && !node.autoEvaluar)) {
      renderActionButtons();
    }
  }

  function renderActionButtons() {
    dom.actionButtons.style.display = "flex";
    dom.actionButtons.innerHTML = "";

    // Restart
    const restartBtn = document.createElement("button");
    restartBtn.classList.add("action-btn", "restart");
    restartBtn.setAttribute("id", "btn-restart");
    restartBtn.innerHTML = "🔄 Reiniciar historia";
    restartBtn.addEventListener("click", restartGame);
    dom.actionButtons.appendChild(restartBtn);

    // Back
    if (state.history.length > 0) {
      const backBtn = document.createElement("button");
      backBtn.classList.add("action-btn", "back");
      backBtn.setAttribute("id", "btn-back");
      backBtn.innerHTML = "↩ Volver atrás";
      backBtn.addEventListener("click", goBack);
      dom.actionButtons.appendChild(backBtn);
    }
  }

  /* ==========================================================
     SNACK EVALUATION — Conditional branch based on snack
     ========================================================== */
  function renderSnackEvaluation(node) {
    // First render the node text so the user reads it
    dom.progressBar.style.width = `${PROGRESS_MAP[node.id] || 75}%`;
    dom.storyCard.className = "story-card";
    dom.chapterIcon.textContent = node.icono || "🔍";
    dom.chapterTitle.textContent = node.titulo;

    dom.storyText.innerHTML = "";
    let paraIdx = 0;
    node.texto.forEach((p) => {
      const subParagraphs = p.split("\n\n");
      subParagraphs.forEach((sub) => {
        const el = document.createElement("p");
        el.classList.add("story-paragraph");
        el.innerHTML = sub.replace(/\n/g, "<br>");
        el.style.animationDelay = `${paraIdx * 0.12}s`;
        dom.storyText.appendChild(el);
        paraIdx++;
      });
    });

    dom.finalBadge.style.display = "none";

    // Build a "continue" button that branches based on snack
    const label = dom.optionsLabel;
    dom.optionsContainer.innerHTML = "";
    dom.optionsContainer.appendChild(label);
    label.textContent = "Tu merienda determinará lo que ocurre…";

    const continueBtn = document.createElement("button");
    continueBtn.classList.add("option-btn");
    continueBtn.setAttribute("id", "btn-snack-reveal");
    const snackName = SNACK_NAMES[state.merienda] || "Desconocida";
    continueBtn.textContent = `¡Saltar! (Merendaste: ${snackName})`;
    continueBtn.style.animationDelay = `${node.texto.length * 0.12 + 0.2}s`;

    continueBtn.addEventListener("click", () => {
      state.history.push(node.id);
      if (state.merienda === "galletas") {
        transitionTo(() => renderNode("desenlace_galletas"));
      } else {
        // patatas or queso
        transitionTo(() => renderNode("desenlace_fuerza"));
      }
    });

    dom.optionsContainer.appendChild(continueBtn);

    dom.actionButtons.innerHTML = "";
    dom.actionButtons.style.display = "none";

    updateSnackIndicator();
  }

  /* ==========================================================
     CHOICE HANDLER
     ========================================================== */
  function handleChoice(option) {
    // Save current to history
    state.history.push(state.currentNodeId);

    // Set snack if applicable
    if (option.setMerienda) {
      state.merienda = option.setMerienda;
    }

    // Transition to next node
    transitionTo(() => renderNode(option.siguienteId));
  }

  /* ==========================================================
     NAVIGATION
     ========================================================== */
  function restartGame() {
    state.currentNodeId = START_NODE;
    state.merienda = null;
    state.history = [];
    transitionTo(() => renderNode(START_NODE));
  }

  function goBack() {
    if (state.history.length === 0) return;
    const prevId = state.history.pop();

    // If going back past the snack selection, reset the snack
    const prevNode = STORY_DATA[prevId];
    if (prevId === "cap2_comedor" || prevId === "warn_gominolas") {
      state.merienda = null;
    }

    transitionTo(() => renderNode(prevId));
  }

  /* ==========================================================
     SNACK INDICATOR
     ========================================================== */
  function updateSnackIndicator() {
    if (state.merienda && state.merienda !== "gominolas") {
      dom.snackIndicator.classList.add("visible");
      dom.snackValue.textContent = SNACK_NAMES[state.merienda] || "—";
    } else {
      dom.snackIndicator.classList.remove("visible");
      dom.snackValue.textContent = "—";
    }
  }

  /* ==========================================================
     INITIALIZATION
     ========================================================== */
  function init() {
    createStarfield(50);
    renderNode(START_NODE);
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
