/*/ CONSTANTES ------------------------------------------------------------
const API_URL = "http://localhost:3000/extraterrestres";

const aliensContainer = document.getElementById("aliensContainer");
const alienForm = document.getElementById("alienForm");

const idInput = document.getElementById("alienId");
const nombreInput = document.getElementById("nombre");
const planetaInput = document.getElementById("planeta");
const nivelPoderInput = document.getElementById("nivelPoder");

// FUNCIONES ------------------------------------------------------------

async function getAliens() {
  aliensContainer.innerHTML = "";
  let response = await fetch(API_URL);
  let aliens = await response.json();

  aliens.forEach(alien => {

    let card = document.createElement("div");
    card.className = "alien-card";
    card.innerHTML = `
      <h3>${alien.nombre}</h3>
      <p><strong>Planeta:</strong> ${alien.planeta}</p>
      <p><strong>Nivel de Poder:</strong> ${alien.nivelPoder}</p>
      <div class="actions">
        <button class="edit">Editar</button>
        <button class="delete">Eliminar</button>
      </div>
    `;

    // Editar
    card.querySelector(".edit").addEventListener("click", () => {
      idInput.value = alien.id;
      nombreInput.value = alien.nombre;
      planetaInput.value = alien.planeta;
      nivelPoderInput.value = alien.nivelPoder;
    });

    // Eliminar (DELETE)
    card.querySelector(".delete").addEventListener("click", async () => {
      await fetch(`${API_URL}/${alien.id}`, { method: "DELETE" });
      getAliens();
    });

    aliensContainer.appendChild(card);
  });
}

// POST y PUT
alienForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = idInput.value;
  const alienData = {
    nombre: nombreInput.value,
    planeta: planetaInput.value,
    nivelPoder: parseInt(nivelPoderInput.value)
  };

  if (id) {
    // PUT
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: parseInt(id), ...alienData })
    });
  } else {
    // POST
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alienData)
    });
  }

  alienForm.reset();
  idInput.value = "";
  getAliens();
});

// Inicial
getAliens();

*/

// CONSTANTES ------------------------------------------------------------
const API_URL = "http://localhost:3000/extraterrestres";

const aliensContainer = document.getElementById("aliensContainer");
const alienForm = document.getElementById("alienForm");

const idInput = document.getElementById("alienId");
const nombreInput = document.getElementById("nombre");
const planetaInput = document.getElementById("planeta");
const nivelPoderInput = document.getElementById("nivelPoder");

// FUNCIONES ------------------------------------------------------------

async function getAliens() {
  aliensContainer.innerHTML = "";
  try {
    let response = await fetch(API_URL);
    if (!response.ok) throw new Error("No se pudo obtener la lista");
    let aliens = await response.json();

    aliens.forEach(alien => {
      let card = document.createElement("div");
      card.className = "alien-card";
      card.innerHTML = `
        <h3>${alien.nombre}</h3>
        <p><strong>Planeta:</strong> ${alien.planeta}</p>
        <p><strong>Nivel de Poder:</strong> ${alien.nivelPoder}</p>
        <div class="actions">
          <button class="edit">Editar</button>
          <button class="delete">Eliminar</button>
        </div>
      `;

      // Editar
      card.querySelector(".edit").addEventListener("click", () => {
        idInput.value = alien.id;
        nombreInput.value = alien.nombre;
        planetaInput.value = alien.planeta;
        nivelPoderInput.value = alien.nivelPoder;
      });

      // Eliminar (DELETE)
      card.querySelector(".delete").addEventListener("click", async () => {
        if (!confirm("¿Seguro que querés eliminar este extraterrestre?")) return;
        try {
          let res = await fetch(`${API_URL}/${alien.id}`, { method: "DELETE" });
          if (!res.ok) throw new Error("Error al eliminar");
          getAliens();
        } catch (err) {
          alert(err.message);
        }
      });

      aliensContainer.appendChild(card);
    });
  } catch (err) {
    alert("Error cargando extraterrestres: " + err.message);
  }
}

// POST y PUT
alienForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = idInput.value;
  const alienData = {
    nombre: nombreInput.value,
    planeta: planetaInput.value,
    nivelPoder: parseInt(nivelPoderInput.value, 10)
  };

  try {
    let res;
    if (id) {
      // PUT
      res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: parseInt(id, 10), ...alienData })
      });
    } else {
      // POST
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alienData)
      });
    }

    if (!res.ok) throw new Error("Error al guardar el extraterrestre");
    alienForm.reset();
    idInput.value = "";
    getAliens();
  } catch (err) {
    alert(err.message);
  }
});

// Inicial
getAliens();

