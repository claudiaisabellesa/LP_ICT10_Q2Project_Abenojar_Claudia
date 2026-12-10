const nicknameDatabase = {
    "claudia": "The Spiral Seeker, hey it's me",
    "shuichi": "The Watchful One, WE LOVE SHUICHI",
    "shuichi saito": "The Watchful One",
    "kirie": "The Spiral Survivor",
    "kirie goshima": "The Spiral Survivor",
    "azami": "The Enigma also the sexual predator",
    "azami kurotani": "The Enigma",
    "mitsuo": "The Determined One",
    "mitsuo goshima": "The Determined One",
    "shuichi's father": "The First Observer, he died",
    "yamaguchi": "The Spiraling Mystery",
    "katayama": "The Spiral Victim lol"
};

function nicknameChecker() {
    const input = document.getElementById("atlas_name");
    const output = document.getElementById("atlas_result");

    if (!input || !output) return;

    const name = input.value.trim();

    if (!name) {
        output.textContent = "Please enter a name first!";
        return;
    }

    const nickname = nicknameDatabase[name.toLowerCase()];

    if (nickname) {
        output.innerHTML = `
            <strong>${escapeHTML(name)}</strong><br>
            Your assigned nickname is:
            <h3>${escapeHTML(nickname)}</h3>
            <small>HELLLOOOOOO! Welcome to the Name Index.</small>
        `;
    } else {
        output.innerHTML = `
            <strong>${escapeHTML(name)}</strong><br>
            Your nickname is:
            <h3>The Unknown Resident</h3>
            <small>This name has not yet been recorded in the atlas.</small>
        `;
    }
}



const elementDatabase = {
    H:  { name: "Hydrogen", number: 1, mass: "1.008", category: "Nonmetal" },
    He: { name: "Helium", number: 2, mass: "4.0026", category: "Noble Gas" },
    C:  { name: "Carbon", number: 6, mass: "12.011", category: "Nonmetal" },
    N:  { name: "Nitrogen", number: 7, mass: "14.007", category: "Nonmetal" },
    O:  { name: "Oxygen", number: 8, mass: "15.999", category: "Nonmetal" },
    F:  { name: "Fluorine", number: 9, mass: "18.998", category: "Halogen" },
    Ne: { name: "Neon", number: 10, mass: "20.180", category: "Noble Gas" },
    P:  { name: "Phosphorus", number: 15, mass: "30.974", category: "Nonmetal" },
    S:  { name: "Sulfur", number: 16, mass: "32.06", category: "Nonmetal" },
    Cl: { name: "Chlorine", number: 17, mass: "35.45", category: "Halogen" },
    Ar: { name: "Argon", number: 18, mass: "39.948", category: "Noble Gas" },
    Se: { name: "Selenium", number: 34, mass: "78.971", category: "Nonmetal" },
    Br: { name: "Bromine", number: 35, mass: "79.904", category: "Halogen" },
    Kr: { name: "Krypton", number: 36, mass: "83.798", category: "Noble Gas" },
    I:  { name: "Iodine", number: 53, mass: "126.904", category: "Halogen" },
    Xe: { name: "Xenon", number: 54, mass: "131.293", category: "Noble Gas" },
    At: { name: "Astatine", number: 85, mass: "[210]", category: "Halogen" },
    Rn: { name: "Radon", number: 86, mass: "[222]", category: "Noble Gas" },
    Ts: { name: "Tennessine", number: 117, mass: "[294]", category: "Halogen" },
    Og: { name: "Oganesson", number: 118, mass: "[294]", category: "Noble Gas" }
};

function elementChecker() {
    const input = document.getElementById("element_name");
    const output = document.getElementById("result");

    if (!input || !output) return;

    const search = input.value.trim();

    if (!search) {
        output.textContent = "Please enter an element symbol or name.";
        return;
    }

    const normalized = search.toLowerCase();

    const element = Object.entries(elementDatabase).find(
        ([symbol, data]) =>
            symbol.toLowerCase() === normalized ||
            data.name.toLowerCase() === normalized
    );

    if (!element) {
        output.innerHTML = `
            <strong>Element not found.</strong>
            <p>Please enter a valid element symbol or name.</p>
            <small>Examples: H, O, C, Cl, Ne, Xe.</small>
        `;
        return;
    }

    const [symbol, data] = element;

    output.innerHTML = `
        <h3>${escapeHTML(data.name)} (${symbol})</h3>
        <hr>
        <p><strong>Atomic Number:</strong> ${data.number}</p>
        <p><strong>Atomic Mass:</strong> ${data.mass} u</p>
        <p><strong>Category:</strong> ${escapeHTML(data.category)}</p>
        <p class="mb-0">Element successfully identified.</p>
    `;
}


const defaultMembers = [
    { first: "Kirie", last: "Goshima" },
    { first: "Shuichi", last: "Saito" },
    { first: "Azami", last: "Kurotani" },
    { first: "Mitsuo", last: "Goshima" },
    { first: "Shuichi's", last: "Father" },
    { first: "Yamaguchi", last: "" },
    { first: "Katayama", last: "" }
];

const storageKey = "uzumakiClubMembers";

function getMembers() {
    try {
        const saved = localStorage.getItem(storageKey);

        if (saved === null) {
            return [...defaultMembers];
        }

        const members = JSON.parse(saved);

        return Array.isArray(members) ? members : [...defaultMembers];
    } catch {
        return [...defaultMembers];
    }
}

let clubMembers = getMembers();

function saveMembers() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(clubMembers));
    } catch {
        alert("Your browser could not save the directory.");
    }
}

function renderMembers() {
    const output = document.getElementById("output");
    const count = document.getElementById("member_count");

    if (!output) return;

    if (count) {
        count.textContent = clubMembers.length;
    }

    if (clubMembers.length === 0) {
        output.innerHTML = `
            <p>No residents have been registered yet.</p>
        `;
        return;
    }

    output.innerHTML = clubMembers.map((member, index) => `
        <div class="member-entry d-flex align-items-center justify-content-between gap-2 mb-2 p-3">
            <div>
                <strong>${escapeHTML(member.first)} ${escapeHTML(member.last)}</strong>
                <br>
                <small>Registered Resident #${index + 1}</small>
            </div>

            <button
                type="button"
                class="btn btn-sm btn-outline-danger"
                data-remove-member="${index}">
                Remove
            </button>
        </div>
    `).join("");
}

function addMember() {
    const firstInput = document.getElementById("first_name");
    const lastInput = document.getElementById("last_name");

    if (!firstInput || !lastInput) return;

    const first = firstInput.value.trim();
    const last = lastInput.value.trim();

    if (!first || !last) {
        alert("Please enter both a first name and a last name.");
        return;
    }

    clubMembers.push({ first, last });

    saveMembers();
    renderMembers();

    firstInput.value = "";
    lastInput.value = "";

    firstInput.focus();
}

function removeMember(index) {
    if (!Number.isInteger(index) || index < 0 || index >= clubMembers.length) {
        return;
    }

    clubMembers.splice(index, 1);

    saveMembers();
    renderMembers();
}


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


document.addEventListener("DOMContentLoaded", () => {

    const nicknameButton = document.getElementById("nickname_button");
    const elementButton = document.getElementById("element_button");
    const memberButton = document.getElementById("member_button");

    if (nicknameButton) {
        nicknameButton.addEventListener("click", nicknameChecker);
    }

    if (elementButton) {
        elementButton.addEventListener("click", elementChecker);
    }

    if (memberButton) {
        memberButton.addEventListener("click", addMember);
    }

    const nicknameInput = document.getElementById("atlas_name");

    if (nicknameInput) {
        nicknameInput.addEventListener("keydown", event => {
            if (event.key === "Enter") nicknameChecker();
        });
    }

    const elementInput = document.getElementById("element_name");

    if (elementInput) {
        elementInput.addEventListener("keydown", event => {
            if (event.key === "Enter") elementChecker();
        });
    }

    const firstInput = document.getElementById("first_name");
    const lastInput = document.getElementById("last_name");

    if (lastInput) {
        lastInput.addEventListener("keydown", event => {
            if (event.key === "Enter") addMember();
        });
    }

    const output = document.getElementById("output");

    if (output) {
        output.addEventListener("click", event => {
            const button = event.target.closest("[data-remove-member]");

            if (button) {
                removeMember(Number(button.dataset.removeMember));
            }
        });

        renderMembers();
    }
});
