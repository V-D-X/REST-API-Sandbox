/**
 * buildForm(container, request, state)
 *
 * Dynamically generates form inputs based on a request definition.
 *
 * Each request module can define:
 *   request.inputs = [
 *     { target, key, label, type, ... }
 *   ]
 *
 * This allows:
 *   - Query parameters (state.params)
 *   - Request bodies (state.body)
 *
 * The form does NOT send requests.
 * It only updates state.
 * runRequest() reads from state when the user clicks "Run".
 */
export function buildForm(container, request, state) {
  // Clear previous inputs when switching requests
  container.innerHTML = "";

  const inputs = request.inputs ?? [];

  // If a request has no inputs, show a simple message.
  // Some endpoints require no parameters or body, this is totally fine!
  if (!inputs.length) {
    container.innerHTML =
      `<div class="text-secondary small">No inputs for this request.</div>`;
    return;
  }

  // Generate one form control per input definition
  for (const inp of inputs) {

    // Unique ID for label/input pairing
    const id =
      `inp_${request.label}_${inp.target}_${inp.key}`.replace(/\s+/g, "_");

    const wrapper = document.createElement("div");
    wrapper.className = "mb-2";

    // Label (human-readable name for the field)
    const label = document.createElement("label");
    label.className = "form-label";
    label.setAttribute("for", id);
    label.textContent = inp.label ?? inp.key;

    let control;

    // If input type is "select", generate a dropdown
    if (inp.type === "select") {
      control = document.createElement("select");
      control.className = "form-select";

      for (const optVal of inp.options ?? []) {
        const opt = document.createElement("option");
        opt.value = optVal;
        opt.textContent = optVal;
        control.appendChild(opt);
      }

    } else {
      // Otherwise generate a text/number/etc input
      control = document.createElement("input");
      control.className = "form-control";
      control.type = inp.type ?? "text";

      if (inp.placeholder) {
        control.placeholder = inp.placeholder;
      }
    }

    control.id = id;

    /**
     * Initialize field value from state.
     *
     * state.params -> query parameters
     * state.body   -> request payload
     *
     * This keeps the UI and request definition in sync when switching between requests
     */
    const current = state[inp.target]?.[inp.key];
    if (current !== undefined && current !== null) {
      control.value = String(current);
    }

    /**
     * When the user changes a field,
     * update the state object.
     *
     * The state object is later passed to runRequest(),
     * which builds the final URL/body.
     */
    const eventName = inp.type === "select" ? "change" : "input";

    control.addEventListener(eventName, () => {
      const raw = control.value;

      // Convert numbers when appropriate
      const value =
        inp.type === "number"
          ? (raw === "" ? "" : Number(raw))
          : raw;

      if (!state[inp.target]) state[inp.target] = {};
      state[inp.target][inp.key] = value;
    });

    wrapper.appendChild(label);
    wrapper.appendChild(control);
    container.appendChild(wrapper);
  }
}