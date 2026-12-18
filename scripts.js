// Initialize EmailJS and other functionalities

document.addEventListener('DOMContentLoaded', function () {
  emailjs.init("X4WnKdYAKQcWyJQiy"); // Replace with your actual EmailJS public key

  // Hamburger menu functionality
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navLinksContainer = document.getElementById('nav-links-container');
  const navbar = document.querySelector('.navbar');
  let lastScrollY = window.scrollY;

  if (hamburgerMenu && navLinksContainer) {
    hamburgerMenu.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
    });

    // Hide navbar on scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > lastScrollY) {
        navbar.classList.add('hidden'); // Hide navbar
      } else {
        navbar.classList.remove('hidden'); // Show navbar
      }
      lastScrollY = window.scrollY;
    });
  }

  // EmailJS functionality (only on pages with the contact form)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const timeInput = document.getElementById('time');
      const currentTime = new Date().toLocaleString();
      timeInput.value = currentTime;
      event.preventDefault(); // Prevent default form submission

      emailjs.sendForm('service_kd4mq3i', 'template_0pjef82', this)
        .then(() => {
          alert('Message sent successfully!');
          contactForm.reset();
        })
        .catch((error) => {
          alert('Failed to send message. Please try again.');
          console.error('EmailJS Error:', error);
        });
    });
  }
});

const soundReference = (text, src) => ({ text, src });

const projects = [
  {
    id: "BBD",
    title: "Brittney's Bad Day (C++ game)",
    type: "C++ Code",
    date: "December 2023",
    description: `For a university project, I created a wave-based game where the player must survive to the end of a round to receive upgrades to get to the furthest round possible.This game was made using C++ and a code-based engine developed by the university. For each enemy, I had to use pointers to assign attributes such as health and speed for each enemy type and dynamically spawn new game objects such as ink projectiles using pointers.  All game assets were created by myself.For a university project, I created a wave-based game where the player must survive to the end of a round to receive upgrades to get to the furthest round possible.`,
    github: "https://github.com/Arii04/Brittneys-Bad-Day",
    media: [
      { type: "image", src: "./images/BBD.jpg" },
      { type: "video", src: "./videos/Brittney's Bad Day.mp4" },
    ],
  },
  {
    id: "OpenGL",
    title: "OpenGL Scene",
    type: "Graphics Programming",
    date: "January 2025",
    description: `For this project, I was tasked with creating an OpenGL program with GLSL shaders. I used various techniques to help set the scene, including fog, light attenuation, shadows through shadow maps, and animated characters.`,
    github: "https://github.com/Arii04/OpenGL-scence",
    media: [
      { type: "image", src: "./images/OpenGL.jpg" },
      { type: "video", src: "./videos/OpenGL.mp4" },
    ],
},
      {
    id: "Sonic",
    title: "Sonic Clone (Unity)",
    type: "Unity Game Development",
    date: "January 2025",
    description: `Sonic Clone was a game made in Unity in which I tried to recreate the physics of a Sonic player character. The main appeal for Sonic is pure speed, momentum, or a combination of both. For this project, I tried to emulate momentum-based movement.`,
    github: "https://github.com/Arii04/sonic-clone",
    media: [
      { type: "image", src: "./images/Sonic Cover.png" },
      { type: "video", src: "./videos/Sonic Clone (Unity).mp4" },
      { type: "image", src: "./images/Sonic End.png" },
    ],
  },
  {
    id: "Forsaken",
    title: "Forsaken Wilds: Ascend (Unreal Engine)",
    type: "Unreal Engine Game Development",
    date: "January 2024",
    description: `Forsaken Wilds: Ascend is a platforming game made in Unreal Engine 5. For this project, we were tasked with going through what an actual game development cycle would be. This means creating a game proposal, design document, Trello board to keep track of development, and a working prototype.`,
    github: "https://github.com/Arii04/ForsakenWildsRemade",
    media: [
      { type: "image", src: "./images/Forsaken Wilds Cover.png" },
      { type: "video", src: "./videos/Forsaken Wilds Final.mp4" },
      { type: "video", src: "./videos/Forsaken Wilds Prototype.mp4" },
    ],
  },
  {
    id: "Pathfinding",
    title: "Pathfinding Algorithm (C++)",
    type: "Artificial Intelligence",
    date: "November 2024",
    description: `For this project, I was tasked with creating artificial intelligence. I did this in terms of pathfinding, specifically for the enemies. The pathfinding algorithm used was A* and allowed the player's chess piece to find a way to the selected node while moving the enemy pieces to other nodes based on what piece they are.`,
    github: "https://github.com/Arii04/Pathfinding-Algorithm",
    media: [
      { type: "image", src: "./images/Pathfinding.png" },
      { type: "video", src: "./videos/Pathfinding Algorithm.mp4" },
   
    ],
  },
  {
    id: "Nova",
    title: "Nova Passage (Unreal Engine)",
    type: "Unreal Engine Game Development",
    date: "April 2025",
    description: `This was a group project in which we were tasked to create an Unreal Engine game. We had settled on a parkour with a large emphasis on movement. I had implemented the movement mechanics such as wall running and wall jumping, as well as the dah ability. I also created a Niagara VFX system for the meteors. \n I approached this project through making it as modular as possible so that values such as speed and jump height can be tweaked later if needed.`,
    github: "",
    media: [
      { type: "image", src: "./images/Nova.png" },
      { type: "video", src: "./videos/Nova.mp4" },
      { type: "image", src: "./images/Nova_IG.png" },
   
    ],
  },
  {
    id: "Alchemistry",
    title: "Alchemistry",
    type: "Game Audio",
    date: "December 2026",
    description: [
      {
        heading: "Project Overview",
        paragraphs: [
          "This was a university project in which I was assigned the role of sound designer.",
          "At this stage, the team's objective was to create a playable prototype that would give players a good idea of the game and its potential.",
          "While the team combined its systems, I was tasked with looking at the assets and systems we had at the time and adding sound to them.",
          "I was provided with a list of nearly 50 sounds covering:",
        ],
        list: ["Enemy sounds", "Player sounds", "UI sounds", "Miscellaneous sounds and music"],
      },
      {
        heading: "Sound Design",
        paragraphs: [
          "To create all these sounds, I used what I had at my disposal at the time. I used Audacity to add effects and experiment with recorded sounds until I achieved the sound I envisioned.",
        ],
        subsections: [
          {
            heading: "Enemy Aggro",
            paragraphs: [
              [
                "For example, for the ",
                soundReference("enemy aggro sound", "./audio/Alchemistry/Enemy/Aggro/Aggro 1.wav"),
                `, I said the word "money" in a low voice. I put the recording into Audacity and pitch-shifted it down by about 40%. I could still make out what was being said, so I reduced the treble and increased the bass. To finish it, I added some reverb.`,
              ],
            ],
          },
          {
            heading: "Fire Sounds",
            paragraphs: [
              [
                "For the ",
                soundReference("fire sounds", "./audio/Alchemistry/Enemy/Attack/Attack - Fire.wav"),
                ", I used a tissue packet to create the higher ",
                soundReference("fire-cackling sounds", "./audio/Alchemistry/Enemy/Movement/Move - Fire.wav"),
                ". I placed a plastic fruit holder around it to simulate the ",
                soundReference("lower rustling in the source audio", "./audio/Alchemistry/Enemy/Death/Death - Fire.wav"),
                ", then tweaked the recording with Audacity.",
              ],
            ],
          },
          {
            heading: "Electric Sounds",
            paragraphs: [
              [
                "For the electric sounds, I used a mix of sounds I made myself (the ",
                soundReference("electric attack", "./audio/Alchemistry/Enemy/Attack/Attack - Electric.wav"),
                " shows this well) and coloured noise generated by Audacity. The ",
                soundReference("electric movement sound", "./audio/Alchemistry/Enemy/Movement/Move - Electric.wav"),
                " is made from pink noise.",
              ],
            ],
          },
          {
            heading: "Earth Sounds",
            paragraphs: [
              [
                "For the earth sounds, I needed a heavy sound, so I hit the microphone. Simply smacking it did not sound right, so I used a keyboard-dusting brush and hit the microphone with the bristle side ",
                soundReference("(Enemy Attack Earth)", "./audio/Alchemistry/Enemy/Attack/Attack - Earth.wav"),
                ".",
              ],
            ],
          },
          {
            heading: "Hurt Sound",
            paragraphs: [
              [
                "For the ",
                soundReference("hurt sound", "./audio/Alchemistry/Enemy/Hurt/Hurt.wav"),
                ", I used BeepBox to get a game-like tone, but it was still missing an impact sound. I added two fingers hitting the back of my hand to contrast the lower pitch with a higher one and add the impact it needed.",
              ],
            ],
          },
          {
            heading: "Door Sounds",
            paragraphs: [
              [
                "For the ",
                soundReference("door sounds", "./audio/Alchemistry/Other/Ambiance/Other - Door Open.wav"),
                ", I was lucky enough to have a window with a blackout blind that conveniently sounded like a hydraulic door. I recorded it and reversed the recording for the ",
                soundReference("closing sound", "./audio/Alchemistry/Other/Ambiance/Other - Door Close.wav"),
                ".",
              ],
            ],
            image: {
              src: "./images/Alchemistry-Door-Close.png",
              alt: "Audacity effects applied to the Door Close sound",
              caption: "Door Close",
              audioClipSrc: "./audio/Alchemistry/Other/Ambiance/Other - Door Close.wav",
            },
          },
        ],
      },
      {
        heading: "Music",
        paragraphs: [
          "For the music, I used a tool called BeepBox at BeepBox.co and created 51-second loops to allow seamless switching between audio based on whether the player was in combat.",
        ],
        subsections: [
          {
            heading: "Menu Music",
            paragraphs: [
              [
                "Since the music was for the ",
                soundReference("menu", "./audio/Alchemistry/Other/Source/Music/Menu music.wav"),
                " and planned for the out-of-combat sections, I wanted it to be more muffled and lower-energy, as if something was waiting to be discovered.",
              ],
              "I started with the voice synths (blue), then added the bass notes (orange). I noticed the song's repetitive nature, so I added variation (yellow). It was still missing drums, which I added last (grey).",
            ],
            image: {
              src: "./images/Alchemistry-Menu-Music.png",
              alt: "Menu music arrangement in BeepBox",
              caption: "Menu music",
              audioClipLabel: "Menu music",
            },
          },
          {
            heading: "Combat Music",
            paragraphs: [
              [
                "The ",
                soundReference("combat music", "./audio/Alchemistry/Other/Source/Music/Battle Music.wav"),
                " was based on the ",
                soundReference("menu music", "./audio/Alchemistry/Other/Source/Music/Menu music.wav"),
                " to keep the synergy and allow dynamic switching between combat and out-of-combat music. It keeps all the same notes from the menu music but changes the vocal synths to a super-saw synth (blue). This packs a lot more punch and brings it to the forefront of the player's attention. The only other change was to the percussion in the drums layer, based on feedback from my team (grey from the middle up). This adds a lot more energy and depth to the track, to the point that my team and I were happy with it.",
              ],
            ],
            image: {
              src: "./images/Alchemistry-Battle-Music.png",
              alt: "Battle music arrangement in BeepBox",
              caption: "Battle music",
              audioClipLabel: "Battle Music",
            },
          },
          {
            heading: "Death Music",
            paragraphs: [
              [
                "For the ",
                soundReference("death music", "./audio/Alchemistry/Other/Source/Music/Death music.wav"),
                ", I put the menu music into Audacity and reversed it, similar to how it was done in older retro games.",
              ],
            ],
          },
        ],
      },
      {
        heading: "Integration and Refinements",
        paragraphs: [
          "I then passed the sound files on to the programmers, who replaced their temporary sound templates and files with my custom ones. The team had issues with a couple of files because too much gain had already been applied, making them much louder than they should have been. To rectify this, I put them back into Audacity, lowered the gain, and re-exported them ready for use.",
          "Adding all these sounds brought more cohesion to the game and allowed the team to bring our vision to life.",
        ],
      },
    ],
    github: "",
    media: [
      { type: "image", src: "./images/Alchemistry.png" },
    ],
    audioGroups: [
      {
        name: "Enemy",
        clips: [
          { label: "Aggro / Aggro 1", src: "./audio/Alchemistry/Enemy/Aggro/Aggro 1.wav", origin: "Mouth" },
          { label: "Attack / Earth", src: "./audio/Alchemistry/Enemy/Attack/Attack - Earth.wav", origin: "Brush on mic" },
          { label: "Attack / Electric", src: "./audio/Alchemistry/Enemy/Attack/Attack - Electric.wav", origin: "Mouth" },
          { label: "Attack / Fire", src: "./audio/Alchemistry/Enemy/Attack/Attack - Fire.wav", origin: "Mouth and tissue" },
          { label: "Attack / Water", src: "./audio/Alchemistry/Enemy/Attack/Attack - Water.wav", origin: "Bottle" },
          { label: "Death / Earth", src: "./audio/Alchemistry/Enemy/Death/Death - Earth.wav", origin: "Comb on desk" },
          { label: "Death / Electric", src: "./audio/Alchemistry/Enemy/Death/Death - Elec.wav", origin: "Mouth" },
          { label: "Death / Fire", src: "./audio/Alchemistry/Enemy/Death/Death - Fire.wav", origin: "Plastic tissue pack in fruit wrapper" },
          { label: "Death / Water", src: "./audio/Alchemistry/Enemy/Death/Death - Water.wav", origin: "Bottle" },
          { label: "Hurt", src: "./audio/Alchemistry/Enemy/Hurt/Hurt.wav" },
          { label: "Movement / Earth", src: "./audio/Alchemistry/Enemy/Movement/Move - Earth.wav", origin: "Mouth" },
          { label: "Movement / Electric", src: "./audio/Alchemistry/Enemy/Movement/Move - Electric.wav", origin: "Pink noise" },
          { label: "Movement / Fire", src: "./audio/Alchemistry/Enemy/Movement/Move - Fire.wav", origin: "Plastic tissue packet" },
          { label: "Movement / Water", src: "./audio/Alchemistry/Enemy/Movement/Move - Water.wav", origin: "Spray bottle" },
          { label: "Projectile hit / Earth", src: "./audio/Alchemistry/Enemy/Projectile hit/Proj Hit - Earth.wav", origin: "Brush on mic" },
          { label: "Projectile hit / Electricity", src: "./audio/Alchemistry/Enemy/Projectile hit/Proj Hit - Electricity.wav" },
          { label: "Projectile hit / Fire", src: "./audio/Alchemistry/Enemy/Projectile hit/Proj Hit - Fire.wav" },
          { label: "Projectile hit / Water", src: "./audio/Alchemistry/Enemy/Projectile hit/Proj Hit - Water.wav", origin: "Bottle" },
          { label: "Projectile in motion / Earth", src: "./audio/Alchemistry/Enemy/Projectile in motion/In Motion - Earth.wav" },
          { label: "Projectile in motion / Electric", src: "./audio/Alchemistry/Enemy/Projectile in motion/In Motion - Electric.wav" },
          { label: "Projectile in motion / Fire", src: "./audio/Alchemistry/Enemy/Projectile in motion/In Motion - Fire.wav", origin: "Plastic tissue pack in fruit wrapper" },
          { label: "Projectile in motion / Water", src: "./audio/Alchemistry/Enemy/Projectile in motion/In Motion - Water.wav", origin: "Bottle" },
        ],
      },
      {
        name: "Other",
        clips: [
          { label: "Ambiance / Door Close", src: "./audio/Alchemistry/Other/Ambiance/Other - Door Close.wav", origin: "Pull down blinds (reverse)" },
          { label: "Ambiance / Door Open", src: "./audio/Alchemistry/Other/Ambiance/Other - Door Open.wav", origin: "Pull down blinds" },
          { label: "Ambiance / Lab", src: "./audio/Alchemistry/Other/Ambiance/Other - Lab.wav", origin: "Guitar static" },
          { label: "Source / Earth", src: "./audio/Alchemistry/Other/Source/Source - Earth.wav" },
          { label: "Source / Electric", src: "./audio/Alchemistry/Other/Source/Source - Electric.wav" },
          { label: "Source / Fire", src: "./audio/Alchemistry/Other/Source/Source - Fire.wav" },
          { label: "Source / Water", src: "./audio/Alchemistry/Other/Source/Source - Water.wav" },
        ],
      },
      {
        name: "Music",
        clips: [
          { label: "Battle Music", src: "./audio/Alchemistry/Other/Source/Music/Battle Music.wav", origin: "BeepBox", originUrl: "https://www.beepbox.co/player/#song=9n31sak2l00e0ft2ma7g0fj07r1i0o432T8v1u1af10r9q012d02x670W7E0T1v2u99f10k8q0331d4aAcF8BcQ4200P6789E179T0v2u22f0q0w10l5d08w4h1E1b8T4v2uf0f0q011z6666ji8k8k3jSBKSJJAArriiiiii07JCABrzrrrrrrr00YrkqHrsrrrrjr005zrAqzrjzrrqr1jRjrqGGrrzsrsA099ijrABJJJIAzrrtirqrqjqixzsrAjrqjiqaqqysttAJqjikikrizrHtBJJAzArzrIsRCITKSS099ijrAJS____Qg99habbCAYrDzh00E0b4h414h0h4g4001000g00418i4zgN8i4z4h414h0h4g4p22NKqf1ji4tlkhOC1IQvKFE_cD2eCieyifajbObB096VE-1ajhWlZdx70SQmIQvK4teAuj8SqDbt8QRfxjN8gHCFO5bNu6cclXkV6242hWG9U5dWfWMbkQwKqAX0ypj6qcY5ZOycG90nDapgFPFB2AxTixx6VEPsHzHK-bTIF5TvvoBCpC00" },
          { label: "Death music", src: "./audio/Alchemistry/Other/Source/Music/Death music.wav" },
          { label: "Menu music", src: "./audio/Alchemistry/Other/Source/Music/Menu music.wav", origin: "BeepBox", originUrl: "https://www.beepbox.co/player/#song=9n31sak0l00e0ft2ma7g0fj07r1i0o432T0v3ua7f10o9q83131d19w0h0E0T1v2ue7f10p7q0331d08A0F5B3Q0140Pea77E361b627638T5v1u50f0qwx10p511d08H-JJAArrqiih999h0E1b6T3v4ugaf0qwx10i611d08SarABJSSSSSRJIAzE1b6b4h414h0h4g4001000g00418i4zgN8i4z4h414h0h4g4p22nKqfijj4tlkhOEuIQvKFE_cD2eCieyifajbObB096VE_p1jhWkzjohMdJ5Hd7Xx7jF7AOdCFOTiddjUkYi4aVGsxiYnxz35uRehwx0AuGyu1juzX0MbuQwIR9S2BHB4pk0WydFB59sB-ntBXcF5yQia0" },
        ],
      },
      {
        name: "Player",
        clips: [
          { label: "Dash", src: "./audio/Alchemistry/Player/Player - Dash.wav", origin: "Mouth" },
          { label: "Grab", src: "./audio/Alchemistry/Player/Player - Grab.wav", origin: "Mouth" },
          { label: "Throw", src: "./audio/Alchemistry/Player/Player - Throw.wav", origin: "Mouth" },
          { label: "Wub (Reverb)", src: "./audio/Alchemistry/Player/Player - Wub (Reverb).wav", origin: "Mouth" },
          { label: "Wub", src: "./audio/Alchemistry/Player/Player - Wub.wav", origin: "Mouth" },
        ],
      },
      {
        name: "UI",
        clips: [
          { label: "Inventory Close", src: "./audio/Alchemistry/UI/UI - Inventory  Close.wav", origin: "Money on fight pad (reversed)" },
          { label: "Inventory Open", src: "./audio/Alchemistry/UI/UI - Inventory  Open.wav", origin: "Money on fight pad" },
          { label: "Inventory Placed", src: "./audio/Alchemistry/UI/UI - Inventory  Placed.wav", origin: "Smiski ball" },
          { label: "Inventory Taken", src: "./audio/Alchemistry/UI/UI - Inventory  Taken.wav", origin: "Reverse of Smiski ball" },
          { label: "Menu click", src: "./audio/Alchemistry/UI/UI - Menu click.wav", origin: "Perfume lid" },
        ],
      },
    ],
  },
];

let currentProjectIndex = 0;

document.getElementById("project-description").addEventListener("click", (event) => {
  const link = event.target.closest("[data-audio-src]");
  if (!link) {
    return;
  }

  const project = projects[currentProjectIndex];
  if (!project.audioGroups) {
    return;
  }

  const source = link.dataset.audioSrc;
  const group = project.audioGroups.find((audioGroup) =>
    audioGroup.clips.some((clip) => clip.src === source)
  );
  if (!group) {
    return;
  }

  const select = document.getElementById(`audio-${group.name.toLowerCase()}`);
  if (!select) {
    return;
  }

  event.preventDefault();
  select.value = source;
  select.dispatchEvent(new Event("change", { bubbles: true }));
  document.getElementById("audio-controls").scrollIntoView({ behavior: "smooth", block: "start" });
  select.closest(".audio-group").querySelector("audio").focus({ preventScroll: true });
});

function showProjectDetails(projectId) {
  currentProjectIndex = projects.findIndex((project) => project.id === projectId);
  updateProjectDetails();
}

function updateProjectDetails() {
  const project = projects[currentProjectIndex];
  document.getElementById("project-title").textContent = project.title;
  document.getElementById("project-type").textContent = project.type;
  document.getElementById("project-date").textContent = project.date;
  document.getElementById("project-date-row").hidden = !project.date;
  const projectDescription = document.getElementById("project-description");
  projectDescription.replaceChildren();
  const appendParagraphs = (container, paragraphs) => {
    paragraphs.forEach((content) => {
      const paragraph = document.createElement("p");
      if (Array.isArray(content)) {
        content.forEach((part) => {
          if (typeof part === "string") {
            paragraph.appendChild(document.createTextNode(part));
          } else {
            const link = document.createElement("a");
            link.href = "#audio-controls";
            link.className = "audio-reference";
            link.dataset.audioSrc = part.src;
            link.textContent = part.text;
            link.setAttribute("aria-label", `Load ${part.text} sample and jump to the audio player`);
            paragraph.appendChild(link);
          }
        });
      } else {
        paragraph.textContent = content;
      }
      container.appendChild(paragraph);
    });
  };

  if (Array.isArray(project.description)) {
    project.description.forEach((section) => {
      const sectionElement = document.createElement("section");
      sectionElement.className = "project-description-section";

      const heading = document.createElement("h2");
      heading.textContent = section.heading;
      sectionElement.appendChild(heading);
      appendParagraphs(sectionElement, section.paragraphs || []);

      if (section.list) {
        const list = document.createElement("ul");
        section.list.forEach((item) => {
          const listItem = document.createElement("li");
          listItem.textContent = item;
          list.appendChild(listItem);
        });
        sectionElement.appendChild(list);
      }

      if (section.subsections) {
        section.subsections.forEach((subsection) => {
          const subsectionElement = document.createElement("section");
          subsectionElement.className = "project-description-subsection";

          const subsectionHeading = document.createElement("h3");
          subsectionHeading.textContent = subsection.heading;
          subsectionElement.appendChild(subsectionHeading);
          appendParagraphs(subsectionElement, subsection.paragraphs);

          if (subsection.image) {
            const imageLink = document.createElement("a");
            imageLink.className = "audio-artwork-link";
            if (subsection.image.audioClipSrc) {
              imageLink.href = "#audio-controls";
              imageLink.dataset.audioSrc = subsection.image.audioClipSrc;
              imageLink.setAttribute(
                "aria-label",
                `Load ${subsection.image.caption} sample and jump to the audio player`
              );
            } else {
              const musicGroup = project.audioGroups.find((group) => group.name === "Music");
              const musicClip = musicGroup && musicGroup.clips.find(
                (clip) => clip.label === subsection.image.audioClipLabel
              );
              if (!musicClip || !musicClip.originUrl) {
                throw new Error(`Missing BeepBox source URL for ${subsection.image.caption}`);
              }

              imageLink.href = musicClip.originUrl;
              imageLink.target = "_blank";
              imageLink.rel = "noopener noreferrer";
              imageLink.setAttribute("aria-label", `Open ${subsection.image.caption} in BeepBox`);
            }

            const figure = document.createElement("figure");
            figure.className = "audio-artwork";
            const image = document.createElement("img");
            image.src = subsection.image.src;
            image.alt = subsection.image.alt;
            const caption = document.createElement("figcaption");
            caption.textContent = subsection.image.caption;

            figure.append(image, caption);
            imageLink.appendChild(figure);
            subsectionElement.appendChild(imageLink);
          }

          sectionElement.appendChild(subsectionElement);
        });
      }

      projectDescription.appendChild(sectionElement);
    });
  } else {
    const paragraph = document.createElement("p");
    paragraph.textContent = project.description;
    projectDescription.appendChild(paragraph);
  }

  const galleryItems = document.getElementById("gallery-items");
  galleryItems.innerHTML = ""; // Clear previous gallery items

  project.media.forEach((item) => {
    if (item.type === "image") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = project.title;

      // Add click event listener to enlarge the image (only in project details)
      img.addEventListener("click", () => openImageModal(img.src));

      galleryItems.appendChild(img);
    } else if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.innerHTML = "Your browser does not support the video tag.";
      galleryItems.appendChild(video);
    }
  });

  const audioControls = document.getElementById("audio-controls");
  audioControls.querySelectorAll("audio").forEach((player) => player.pause());
  const audioGroupList = document.getElementById("audio-group-list");
  audioGroupList.replaceChildren();
  audioControls.hidden = !project.audioGroups;
  if (project.audioGroups) {
    project.audioGroups.forEach((group) => {
      const groupElement = document.createElement("section");
      groupElement.className = "audio-group";

      const label = document.createElement("label");
      const select = document.createElement("select");
      const player = document.createElement("audio");
      const selectId = `audio-${group.name.toLowerCase()}`;

      label.htmlFor = selectId;
      label.textContent = group.name;
      select.id = selectId;
      select.setAttribute("aria-label", `${group.name} audio clips`);

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Choose a sound...";
      select.appendChild(placeholder);

      let optionGroup = null;
      let optionGroupName = "";
      group.clips.forEach((clip) => {
        const option = document.createElement("option");
        option.value = clip.src;
        const separatorIndex = clip.label.indexOf(" / ");
        let optionParent = select;
        if (separatorIndex !== -1) {
          const category = clip.label.slice(0, separatorIndex);
          option.textContent = clip.label.slice(separatorIndex + 3);
          if (category !== optionGroupName) {
            optionGroup = document.createElement("optgroup");
            optionGroup.label = category;
            select.appendChild(optionGroup);
            optionGroupName = category;
          }
          optionParent = optionGroup;
        } else {
          option.textContent = clip.label;
          optionGroup = null;
          optionGroupName = "";
        }
        optionParent.appendChild(option);
      });

      const status = document.createElement("p");
      status.className = "audio-status";
      status.setAttribute("aria-live", "polite");
      status.textContent = "Choose a sound to load it into the player.";

      player.controls = true;
      player.preload = "none";
      player.hidden = true;
      player.setAttribute("aria-label", `${group.name} audio player`);
      select.addEventListener("change", () => {
        if (select.value) {
          audioGroupList.querySelectorAll("audio").forEach((otherPlayer) => {
            if (otherPlayer !== player) {
              otherPlayer.pause();
            }
          });
          const selectedClip = group.clips.find((clip) => clip.src === select.value);
          status.replaceChildren();
          if (selectedClip && selectedClip.origin) {
            status.append("Origin: ");
            if (selectedClip.originUrl) {
              const originLink = document.createElement("a");
              originLink.href = selectedClip.originUrl;
              originLink.textContent = selectedClip.origin;
              originLink.target = "_blank";
              originLink.rel = "noopener noreferrer";
              status.appendChild(originLink);
            } else {
              status.append(selectedClip.origin);
            }
          }
          player.src = encodeURI(select.value);
          player.hidden = false;
          player.load();
        } else {
          player.removeAttribute("src");
          player.hidden = true;
          status.textContent = "Choose a sound to load it into the player.";
          player.load();
        }
      });

      groupElement.append(label, select, status, player);
      audioGroupList.appendChild(groupElement);
    });
  }

  // Add GitHub link
  const githubLinkContainer = document.getElementById("github-link");
  if (project.github) {
    githubLinkContainer.innerHTML = `<a href="${project.github}" target="_blank" class="github-link">View on GitHub</a>`;
  } else {
    githubLinkContainer.innerHTML = ""; // Clear if no GitHub link
  }

  document.getElementById("portfolio-section").style.display = "none";
  document.getElementById("project-details").style.display = "block";

  // Enable/disable navigation buttons
  document.getElementById("prev-project").disabled = currentProjectIndex === 0;
  document.getElementById("next-project").disabled = currentProjectIndex === projects.length - 1;
}

function navigateProject(direction) {
  currentProjectIndex += direction;
  updateProjectDetails();
}

function openImageModal(imageSrc) {
  const modal = document.getElementById("image-modal");
  const modalImage = document.getElementById("modal-image");

  modalImage.src = imageSrc; // Set the source of the modal image
  modal.style.display = "block"; // Show the modal
}

function closeImageModal() {
  const modal = document.getElementById("image-modal");
  modal.style.display = "none"; // Hide the modal
}

function hideProjectDetails() {
  document.getElementById("project-details").style.display = "none"; // Hide project details
  document.getElementById("portfolio-section").style.display = "block"; // Show portfolio grid
}

// Remove event listeners for portfolio grid images
document.querySelectorAll(".portfolio-item img").forEach((img) => {
  img.removeEventListener("click", () => openImageModal(img.src));
});

