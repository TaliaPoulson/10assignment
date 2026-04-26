const buttonArea = document.querySelector("#filterButtons");
const cards = document.querySelector("#cards");
const pageTitle = document.querySelector("#pageTitle");

let senators = [];

fetch("js/senators.js")
    .then(response => response.json())
    .then(data => {
        senators = data;
        createButtons();
        displaySenators(senators);
    });

function createButtons() {
    createButton("All Senators", senators);

    createButton("Democrats", senators.filter(senator => senator.party === "D"));
    createButton("Republicans", senators.filter(senator => senator.party === "R"));
    createButton("Senior Senators", senators.filter(senator => senator.state_rank === "senior"));
    createButton("Election 2024", senators.filter(senator => senator.next_election === "2024"));
}

function createButton(label, list) {
    const button = document.createElement("button");
    button.textContent = label;

    button.addEventListener("click", () => {
        pageTitle.textContent = label;
        displaySenators(list);
    });

    buttonArea.appendChild(button);
}

function displaySenators(list) {
    cards.innerHTML = "";

    list.forEach(senator => {
        const card = document.createElement("article");

        if (senator.party === "D") {
            card.className = "card democrat";
        } else if (senator.party === "R") {
            card.className = "card republican";
        } else {
            card.className = "card independent";
        }

        const image = document.createElement("img");
        image.src = `https://unitedstates.github.io/images/congress/225x275/${senator.id}.jpg`;
        image.alt = `${senator.first_name} ${senator.last_name}`;

        const content = document.createElement("div");
        content.className = "card-content";

        const name = document.createElement("h3");
        name.textContent = `${senator.first_name} ${senator.last_name}`;

        const party = document.createElement("p");
        party.textContent = `Party: ${senator.party}`;

        const state = document.createElement("p");
        state.textContent = `State: ${senator.state}`;

        const rank = document.createElement("p");
        rank.textContent = `Rank: ${senator.state_rank}`;

        const seniority = document.createElement("p");
        seniority.textContent = `Seniority: ${senator.seniority} years`;

        const election = document.createElement("p");
        election.textContent = `Next Election: ${senator.next_election}`;

        const phone = document.createElement("p");
        phone.textContent = `Phone: ${senator.phone}`;

        const link = document.createElement("a");
        link.href = senator.url;
        link.textContent = "Visit Website";
        link.target = "_blank";

        content.appendChild(name);
        content.appendChild(party);
        content.appendChild(state);
        content.appendChild(rank);
        content.appendChild(seniority);
        content.appendChild(election);
        content.appendChild(phone);
        content.appendChild(link);

        card.appendChild(image);
        card.appendChild(content);

        cards.appendChild(card);
    });
}