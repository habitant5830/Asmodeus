const knowledgeLibrary = [
  {
    id: "reality",
    name: "Reality",
    description: "What exists, what can be known, and how we understand the nature of existence.",
    topics: [
      {
        id: "existence",
        title: "Existence and Being",
        description: "Questions about what it means for something to exist, the nature of being, and the distinction between appearance and reality.",
        connections: ["Philosophy", "Physics", "Knowledge"]
      },
      {
        id: "space-time",
        title: "Space and Time",
        description: "The structure of space-time, its relationship to matter and motion, and the ways physics and philosophy investigate it.",
        connections: ["Physics", "Philosophy", "Knowledge"]
      },
      {
        id: "cosmos",
        title: "The Universe",
        description: "The observable universe, cosmological models, cosmic evolution and questions about what may lie beyond observation.",
        connections: ["Physics", "Knowledge", "Technology"]
      },
      {
        id: "perception",
        title: "Appearance and Reality",
        description: "How perception, interpretation and scientific instruments shape our access to the world.",
        connections: ["Consciousness", "Knowledge", "Philosophy"]
      }
    ]
  },
  {
    id: "physics",
    name: "Physics",
    description: "The study of matter, energy, motion, forces and the fundamental structure of the physical universe.",
    topics: [
      {
        id: "classical-mechanics",
        title: "Classical Mechanics",
        description: "Motion, forces, energy and the mathematical principles used to describe macroscopic physical systems.",
        connections: ["Reality", "Technology", "Knowledge"]
      },
      {
        id: "quantum-physics",
        title: "Quantum Physics",
        description: "The behaviour of matter and energy at microscopic scales, including quantum states, measurement and probability.",
        connections: ["Reality", "Knowledge", "Philosophy"]
      },
      {
        id: "relativity",
        title: "Relativity",
        description: "Space-time, gravity, reference frames and the relationship between space, time and physical observation.",
        connections: ["Reality", "Technology", "Knowledge"]
      },
      {
        id: "thermodynamics",
        title: "Thermodynamics",
        description: "Heat, energy, entropy and the physical principles governing energy transformations.",
        connections: ["Life", "Reality", "Technology"]
      }
    ]
  },
  {
    id: "life",
    name: "Life",
    description: "Living systems, biological processes, evolution and the extraordinary diversity of organisms.",
    topics: [
      {
        id: "origin-of-life",
        title: "Origin of Life",
        description: "Scientific hypotheses and research concerning how the first living systems may have emerged from non-living chemistry.",
        connections: ["Chemistry", "Physics", "Reality"]
      },
      {
        id: "evolution",
        title: "Evolution",
        description: "How populations change over generations through mechanisms including natural selection, mutation and genetic drift.",
        connections: ["Humanity", "Knowledge", "Ecology"]
      },
      {
        id: "biology",
        title: "Cellular Biology",
        description: "The structure and function of cells, molecular processes, genetics and the foundations of biological organisation.",
        connections: ["Consciousness", "Technology", "Chemistry"]
      },
      {
        id: "ecology",
        title: "Ecology",
        description: "Relationships between organisms, populations and environments, including ecosystems and biodiversity.",
        connections: ["Humanity", "Evolution", "Reality"]
      }
    ]
  },
  {
    id: "consciousness",
    name: "Consciousness",
    description: "Subjective experience, perception, cognition, identity and the unresolved questions surrounding the mind.",
    topics: [
      {
        id: "subjective-experience",
        title: "Subjective Experience",
        description: "The first-person character of experience and the philosophical and scientific questions it raises.",
        connections: ["Philosophy", "Knowledge", "Reality"]
      },
      {
        id: "neuroscience",
        title: "Neuroscience",
        description: "The nervous system, brain activity and the biological mechanisms associated with perception, thought and behaviour.",
        connections: ["Life", "Technology", "Humanity"]
      },
      {
        id: "perception-and-cognition",
        title: "Perception and Cognition",
        description: "How organisms process information, recognise patterns, form memories and make decisions.",
        connections: ["Knowledge", "Humanity", "Life"]
      },
      {
        id: "identity",
        title: "Personal Identity",
        description: "Questions about continuity, memory, selfhood and what makes a person the same person over time.",
        connections: ["Philosophy", "Humanity", "Knowledge"]
      }
    ]
  },
  {
    id: "humanity",
    name: "Humanity",
    description: "Human origins, cultures, societies, behaviour, institutions and our relationship with the world.",
    topics: [
      {
        id: "human-origins",
        title: "Human Origins",
        description: "Human evolution, early populations, migration and the development of our species.",
        connections: ["Life", "Evolution", "Knowledge"]
      },
      {
        id: "society",
        title: "Society and Institutions",
        description: "How social structures, institutions, norms and systems of organisation shape collective human life.",
        connections: ["Philosophy", "Technology", "Knowledge"]
      },
      {
        id: "culture",
        title: "Culture and Meaning",
        description: "How languages, traditions, symbols and shared practices influence human understanding and identity.",
        connections: ["Philosophy", "Consciousness", "Knowledge"]
      },
      {
        id: "human-behaviour",
        title: "Human Behaviour",
        description: "Biological, psychological and social influences on human decisions, motivations and actions.",
        connections: ["Consciousness", "Life", "Society"]
      }
    ]
  },
  {
    id: "knowledge",
    name: "Knowledge",
    description: "Evidence, reasoning, scientific inquiry, information, uncertainty and the limits of human understanding.",
    topics: [
      {
        id: "epistemology",
        title: "Epistemology",
        description: "The philosophical study of knowledge, justification, belief, evidence and the limits of what can be known.",
        connections: ["Philosophy", "Consciousness", "Reality"]
      },
      {
        id: "scientific-method",
        title: "Scientific Method",
        description: "Observation, hypothesis formation, testing, reproducibility, peer criticism and the development of scientific explanations.",
        connections: ["Physics", "Life", "Technology"]
      },
      {
        id: "critical-thinking",
        title: "Critical Thinking",
        description: "Evaluating arguments, identifying assumptions, recognising fallacies and distinguishing strong evidence from weak claims.",
        connections: ["Philosophy", "Humanity", "Consciousness"]
      },
      {
        id: "information",
        title: "Information and Information Theory",
        description: "The mathematical and conceptual study of information, communication, uncertainty and information processing.",
        connections: ["Technology", "Physics", "Life"]
      }
    ]
  },
  {
    id: "philosophy",
    name: "Philosophy",
    description: "Fundamental questions about existence, ethics, reason, knowledge, meaning and human thought.",
    topics: [
      {
        id: "metaphysics",
        title: "Metaphysics",
        description: "The study of fundamental questions concerning existence, causation, identity, possibility and the nature of reality.",
        connections: ["Reality", "Knowledge", "Consciousness"]
      },
      {
        id: "ethics",
        title: "Ethics",
        description: "The examination of moral values, responsibility, freedom, harm and competing accounts of how people should act.",
        connections: ["Humanity", "Society", "Knowledge"]
      },
      {
        id: "political-philosophy",
        title: "Political Philosophy",
        description: "Questions concerning authority, liberty, justice, rights, power and the organisation of collective life.",
        connections: ["Humanity", "Ethics", "Technology"]
      },
      {
        id: "philosophy-of-science",
        title: "Philosophy of Science",
        description: "The examination of scientific explanation, evidence, objectivity, models and the limits of scientific knowledge.",
        connections: ["Knowledge", "Physics", "Reality"]
      }
    ]
  },
  {
    id: "technology",
    name: "Technology",
    description: "Human-made systems, tools, computation and their influence on knowledge and society.",
    topics: [
      {
        id: "computing",
        title: "Computing",
        description: "Computation, algorithms, programming languages and the foundations of digital information processing.",
        connections: ["Knowledge", "Physics", "Humanity"]
      },
      {
        id: "artificial-intelligence",
        title: "Artificial Intelligence",
        description: "Computational systems designed to perform tasks associated with learning, reasoning, perception and language.",
        connections: ["Consciousness", "Knowledge", "Humanity"]
      },
      {
        id: "digital-society",
        title: "Digital Society",
        description: "How networked technologies influence communication, institutions, privacy, access to information and human behaviour.",
        connections: ["Humanity", "Philosophy", "Knowledge"]
      },
      {
        id: "future-of-technology",
        title: "Future of Technology",
        description: "Potential technological developments, their uncertainties and their possible consequences for life and society.",
        connections: ["Physics", "Life", "Humanity"]
      }
    ]
  }
];

const domainsContainer = document.getElementById("knowledge-domains");
const searchInput = document.getElementById("knowledge-search");
const filterSelect = document.getElementById("knowledge-filter");
const countElement = document.getElementById("knowledge-count");
const emptyElement = document.getElementById("knowledge-empty");
const detailContainer = document.getElementById("knowledge-detail");

function initialiseKnowledgeLibrary() {
  knowledgeLibrary.forEach((domain) => {
    const option = document.createElement("option");
    option.value = domain.id;
    option.textContent = domain.name;
    filterSelect.appendChild(option);
  });

  searchInput.addEventListener("input", renderKnowledgeLibrary);
  filterSelect.addEventListener("change", renderKnowledgeLibrary);

  renderKnowledgeLibrary();
}

function renderKnowledgeLibrary() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDomain = filterSelect.value;

  domainsContainer.replaceChildren();

  let visibleTopics = 0;

  knowledgeLibrary.forEach((domain) => {
    if (selectedDomain !== "all" && domain.id !== selectedDomain) {
      return;
    }

    const matchingTopics = domain.topics.filter((topic) => {
      const searchable = [
        domain.name,
        domain.description,
        topic.title,
        topic.description,
        ...topic.connections
      ].join(" ").toLowerCase();

      return searchable.includes(query);
    });

    if (!matchingTopics.length) return;

    visibleTopics += matchingTopics.length;

    const section = document.createElement("section");
    section.className = "knowledge-domain";

    const heading = document.createElement("div");
    heading.className = "knowledge-domain-heading";

    const title = document.createElement("h2");
    title.textContent = domain.name;

    const description = document.createElement("p");
    description.textContent = domain.description;

    heading.append(title, description);
    section.appendChild(heading);

    const topics = document.createElement("div");
    topics.className = "knowledge-topic-grid";

    matchingTopics.forEach((topic) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "knowledge-topic";
      button.setAttribute("aria-label", `Explore ${topic.title}`);

      const topicTitle = document.createElement("strong");
      topicTitle.textContent = topic.title;

      const topicDescription = document.createElement("span");
      topicDescription.textContent = topic.description;

      const explore = document.createElement("span");
      explore.className = "knowledge-topic-action";
      explore.textContent = "Explore subject →";

      button.append(topicTitle, topicDescription, explore);
      button.addEventListener("click", () => {
        showKnowledgeTopic(domain, topic);
      });

      topics.appendChild(button);
    });

    section.appendChild(topics);
    domainsContainer.appendChild(section);
  });

  countElement.textContent =
    `${visibleTopics} subject${visibleTopics === 1 ? "" : "s"} available`;

  emptyElement.hidden = visibleTopics !== 0;
}

function showKnowledgeTopic(domain, topic) {
  detailContainer.replaceChildren();

  const domainLabel = document.createElement("p");
  domainLabel.className = "knowledge-detail-domain";
  domainLabel.textContent = domain.name.toUpperCase();

  const title = document.createElement("h2");
  title.textContent = topic.title;

  const description = document.createElement("p");
  description.className = "knowledge-detail-description";
  description.textContent = topic.description;

  const connectionHeading = document.createElement("h3");
  connectionHeading.textContent = "Related domains";

  const connections = document.createElement("div");
  connections.className = "knowledge-connections";

  topic.connections.forEach((connection) => {
    const connectedDomain = knowledgeLibrary.find(
      (item) => item.name === connection
    );

    if (!connectedDomain) return;

    const link = document.createElement("button");
    link.type = "button";
    link.textContent = connection;
    link.addEventListener("click", () => {
      filterSelect.value = connectedDomain.id;
      searchInput.value = "";
      renderKnowledgeLibrary();
      document.getElementById("knowledge-domains").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    connections.appendChild(link);
  });

  const researchNote = document.createElement("p");
  researchNote.className = "knowledge-research-note";
  researchNote.textContent =
    "This is an introductory subject entry. Detailed research, primary sources, competing explanations and references will be developed as this library grows.";

  detailContainer.append(
    domainLabel,
    title,
    description,
    connectionHeading,
    connections,
    researchNote
  );

  if (topic.id === "subjective-experience") {
    const researchLink = document.createElement("a");
    researchLink.className = "knowledge-research-link";
    researchLink.href = "/research/consciousness.html";
    researchLink.textContent = "Read the full research article →";
    detailContainer.appendChild(researchLink);
  }

  document.getElementById("subject-detail").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

initialiseKnowledgeLibrary();
