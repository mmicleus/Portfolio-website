let education = [
  {
    uniName: "National College Of Ireland",
    program: "BSc (Hons) in Computing Science",
    period: "September 2022 - May 2026",
  },
  {
    uniName: "Informal School of IT",
    program: ".NET Web Development Bootcamp",
    period: "June 2020 - September 2020",
  },
];

let skills = [
  {
    src: {
      src: "devicons devicons-html5",
      type: 0,
    },
    title: "HTML 5",
  },
  {
    src: {
      src: "devicons devicons-css3",
      type: 0,
    },
    title: "CSS",
  },
  {
    src: {
      src: "devicons devicons-sass",
      type: 0,
    },
    title: "SASS",
  },
  {
    src: {
      src: "devicons devicons-bootstrap",
      type: 0,
    },
    title: "Bootstrap",
  },
  {
    src: {
      src: "devicons devicons-javascript",
      type: 0,
    },
    title: "Javascript",
  },
  {
    src: {
      src: "devicons devicons-angular",
      type: 0,
    },
    title: "Angular",
  },
  {
    src: {
      src: "devicons devicons-java",
      type: 0,
    },
    title: "Java",
  },
  {
    src: {
      src: "devicons devicons-github_badge",
      type: 0,
    },
    title: "GitHub",
  },
  {
    src: {
      src: "../img/icons/sql-server.png",
      type: 1,
    },
    title: "SQL",
  },
];

let iconTitles = {
  "devicons devicons-html5": "HTML 5",
  "devicons devicons-css3": "CSS",
  "devicons devicons-sass": "SASS",
  "devicons devicons-bootstrap": "Bootstrap",
  "devicons devicons-javascript": "Javascript",
  "devicons devicons-angular": "Angular",
  "devicons devicons-python": "Python",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/typescript.svg?raw=true":
    "TypeScript",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/fastapi.svg?raw=true":
    "FastAPI",
  "devicons devicons-java": "Java",
  "devicons devicons-github_badge": "GitHub",
  "devicons devicons-firebase": "Firebase",
  "devicons devicons-responsive": "Responsive Web Design",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/sql-server.png?raw=true":
    "SQL",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/c-sharp.png?raw=true":
    "C#",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/blazor.png?raw=true":
    "Blazor",
  "https://github.com/mmicleus/portfolio/blob/main/img/icons/dotnet.png?raw=true":
    ".Net",
};

let frontendProjects = [
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie.png?raw=true",
    desc: "Bike rental website",
    modal: {
      title: "Bike rental website",
      desc: "This website allows users to book one or more bikes and choose from several models as well as the quantity, date and time. It uses Firebase for the backend.The website was built using Angular, namely Angular Router, Forms, Authentication, and HttpClient.",
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie2.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie3.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie4.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/biking/Biking.ie5.png?raw=true",
      ],
      github: "https://github.com/mmicleus/Bike-rental",
      demo: "https://mmicleus.github.io/Bike-rental/",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-bootstrap",
        "devicons devicons-javascript",
        "devicons devicons-angular",
        "devicons devicons-firebase",
      ],
    },
  },
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax.png?raw=true",
    desc: "Cinema Website",
    modal: {
      title: "Cinema Website",
      desc: "Built this website as part of a college assignment. It enables users to search for movies and book cinema tickets. Used Vanilla Javascript for the business logic, including searching for movies, transfering data between pages and form validation.",
      // src:"https://mmicleus.github.io/portfolio/docs/assets/movie.jpeg",
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax2.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax3.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax4.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax5.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax6.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema/cinemax7.png?raw=true",
      ],
      github: "https://github.com/mmicleus/cinema",
      demo: "https://mmicleus.github.io/cinema/index.html",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-bootstrap",
        "devicons devicons-javascript",
      ],
    },
  },
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/alarm/Alarm.png?raw=true",
    desc: "Alarm app",
    modal: {
      title: "Alarm app",
      desc: "A mobile alarm app clone built using Vanilla Javascript.",
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/alarm/Alarm.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/alarm/Alarm2.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/alarm/Alarm3.png?raw=true",
      ],
      github: "https://github.com/mmicleus/Alarm-Application",
      demo: "https://mmicleus.github.io/Alarm-Application/",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-javascript",
      ],
    },
  },
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/ticTacToe/TicTacToe.png?raw=true",
    desc: "Tic-Tac-Toe Game",
    modal: {
      title: "Tic-Tac-Toe Game",
      desc: "A Tic-Tac-Toe game built using Vanilla Javascript.",
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/ticTacToe/TicTacToe.png?raw=true",
      ],
      github: "https://github.com/mmicleus/tic-tac-toe",
      demo: "https://mmicleus.github.io/tic-tac-toe/",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-javascript",
      ],
    },
  },
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/quiz/Quiz.png?raw=true",
    desc: "Quiz game",
    modal: {
      title: "Quiz game",
      desc: "A Quiz game built using Vanilla Javascript.",
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/quiz/Quiz.png?raw=true",
      ],
      github: "https://github.com/mmicleus/quiz",
      demo: "https://mmicleus.github.io/quiz/",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-javascript",
      ],
    },
  },
  // {
  //     src:"../img/portfolio/Quiz.png",
  //     desc:"Quiz game",
  //     modal:{
  //         title:"Bike rental website",
  //         desc: "Created using Angular",
  //         src:"../img/portfolio/Biking.ie.png",
  //         github:"https://github.com/mmicleus/Bike-rental",
  //         demo:"https://mmicleus.github.io/Bike-rental/",
  //         technologies:["devicons devicons-html5","devicons devicons-css3","devicons devicons-sass","devicons devicons-bootstrap","devicons devicons-javascript","devicons devicons-angular"]
  //     }
  // },
];

let fullstackProjects = [
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport1.png?raw=true",
    desc: "Flight Tracking App",
    preview:"img/airport/airport-app demo.mp4",
    modal: {
      title: "Flight Tracking App",
      desc: `
<div align="left">

    <p>
        A full-stack web app for looking up any airport's arrivals and departures and tracking flights on a live map.
        Search for any airport in the world to see its arrivals and departures board: times, status, gates, terminals and airline logos, refreshed automatically every few minutes. Click a flight for its full details. Press a flight's bell button to receive on-screen alerts when a flight's status changes (e.g. delayed, cancelled, diverted, departs, is approaching or lands). Add flights to the map for live tracking of their geolocation; if a plane has no live geolocation, the app estimates one along its route
    </p>

    <p>How it's built</p>

    <p>- Frontend: Angular 16 with TypeScript, RxJS, and the Google Maps JavaScript API.</p>

    <p>- Backend: Python with FastAPI, httpx and Pydantic. It sits between the browser and three flight data providers (AeroDataBox, API Ninjas and AirLabs)</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- REST API (/api) for airport search, airport details, schedules, airline logos and live flight positions.</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- API keys are kept on the server. The browser never talks to the providers directly</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- Input is validated before any provider call: ICAO code format, date and time format, and time ranges of at most 12 hours.</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- Provider responses are validated and trimmed with Pydantic models</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- caches airline logos to save repeat API calls</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- One shared HTTP client with timeouts and connection reuse.</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- Hosting: the backend also serves the built frontend, so the whole app is deployed as one service on FastAPI Cloud.</p>

    <p>&nbsp;&nbsp;&nbsp;&nbsp;- Demo mode with recorded data from four airports, so anyone can try it if flight data providers are not available</p>

</div>

            `,
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport1.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport2.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport2%20(2).png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport3.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport3%20(2).png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport4.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport5.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport6.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport7.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/airport/airport8.png?raw=true",
      ],
      github: "https://github.com/mmicleus/airport-app",
      demo: "https://flight-tracking.fastapicloud.dev",
      video: "https://drive.google.com/file/d/1zX1vy66mP5_v0q340-R8aGMteu717SDI/view?usp=sharing",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/typescript.svg?raw=true",
        "devicons devicons-angular",
        "devicons devicons-python",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/fastapi.svg?raw=true",
        "devicons devicons-responsive",
      ],
    },
  },
  {
    src: "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema1.png?raw=true",
    desc: "Cinema Website / Management System",
    modal: {
      title: "Cinema \n Website / Management System",
      desc: `

<div style="font-family:Arial,sans-serif;font-size:11pt;color:#000;line-height:1.15;text-align:left"><p><strong>Cinemax: Cinema Management System</strong></p><p>A personal project built for running a fictional chain of cinemas called Cinemax. Moviegoers browse what's showing at each branch, choose a session (movie screening), and pick seats on an interactive map of the venue seat layout. They can check out as a guest or as signed-in users, get a confirmation by email, and see all their bookings later, each with a seat map showing their seats.</p><p>Cinema staff have their own admin area that allows the following:</p><ul><li>add movies to the cinema’s database by searching The Movie Database (TMDB).</li><li>Create, update and delete branches and venues</li><li>Create update and delete sessions (movie screenings)</li><li>view the bookings made for each session</li></ul><p>A scheduling engine keeps 14 days of movie screenings planned for every branch and venue. It follows opening hours, prevents overlaps and leaves cleaning time between screenings. Every midnight, it adds the schedule for an extra day so that moviegoers can book screenings up to 14 days in advance at all times.</p><p><strong>Live demo:</strong> <a href="https://cinema-ms.ashybay-cbe5e038.uksouth.azurecontainerapps.io">https://cinema-ms.ashybay-cbe5e038.uksouth.azurecontainerapps.io</a></p><p><strong>How it is built</strong></p><p>Cinemax is a <strong>Blazor WebAssembly</strong> app, delivered by an <strong>ASP.NET Core</strong> server which also provides the API, with both the client and the server written in C#:</p><ul><li><strong>Client:</strong> the user interface runs in the browser as WebAssembly, so pages respond without full page reloads.</li><li><strong>Server:</strong> an ASP.NET Core API serves the client, handles sign-in with ASP.NET Core Identity and JWT tokens, and stores data with Entity Framework Core</li><li><strong>Shared:</strong> one set of data classes (DTOs) used by both client and server, so the two always agree on the shape of the data</li></ul><p>For data storage it uses <strong>SQL Server</strong> in production and a <strong>SQLite</strong> file for local development, so you can clone it and run it without installing a database. In production it ships as a single <strong>Docker</strong> container; the live demo runs on <strong>Azure Container Apps</strong> with an <strong>Azure SQL Database</strong></p><p><strong>Tech stack:</strong> C#, .NET 7, Blazor WebAssembly, ASP.NET Core Web API, Entity Framework Core, SQL Server / Azure SQL, SQLite, ASP.NET Core Identity, JWT, Bootstrap 5, MailKit, Docker, Azure Container Apps</p></div>
`,
      src: [
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema1.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema2.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema3.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema4.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema5.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema6.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema7.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema8.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/cinema9.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/Screenshot%202026-12-18%20190914.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/Screenshot%202026-12-18%20191041.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/Screenshot%202026-12-18%20191120.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/Screenshot%202026-12-18%20191212.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/cinema2/Screenshot%202026-12-18%20191845.png?raw=true",
      ],
      github:
        "https://github.com/mmicleus/Cinemax",
      demo: "https://cinema-ms.ashybay-cbe5e038.uksouth.azurecontainerapps.io",
      video:"https://drive.google.com/file/d/1pJ6_XNmowekvHXfYdGWvYBVq8AGKuqO8/view?usp=sharing",
      technologies: [
        "devicons devicons-html5",
        "devicons devicons-css3",
        "devicons devicons-bootstrap",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/blazor.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/c-sharp.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/dotnet.png?raw=true",
        "https://github.com/mmicleus/portfolio/blob/main/img/icons/sql-server.png?raw=true",
        "devicons devicons-responsive",
      ],
    },
  },
];

let modalCloseBtn = document.querySelector(".modal-close-btn");

modalCloseBtn.addEventListener("click", closeModal);

function getIconTitle(icon) {
  return iconTitles[icon];
}

function GetTextByType(data) {
  if (data.includes("devicons"))
    return `<li class="list-inline-item"><i class="${data}" title="${getIconTitle(data)}"></i></li>`;
  else
    return `<li class="list-inline-item"><img class="tech-img" src="${data}" title="${getIconTitle(data)}"></li>`;
}

// ---------- Project cards ----------
// Each project can have an optional `preview`: a short, muted video clip that
// plays when the card is hovered, e.g. preview: "img/airport/preview.mp4".
// Keep clips small (a few seconds, mp4/webm, no audio). Projects without one
// cycle through their modal screenshots on hover instead.

// Too generic to be worth showing as a tag on the card.
const HIDDEN_CARD_TAGS = ["HTML 5", "CSS", "Responsive Web Design"];
const SLIDESHOW_INTERVAL_MS = 1200;

function getCardTags(technologies) {
  const titles = technologies.map(getIconTitle).filter(Boolean);
  const tags = titles.filter((title) => !HIDDEN_CARD_TAGS.includes(title));
  return (tags.length ? tags : titles).join(" · ");
}

function renderProjectCard(project, index, onClickName) {
  const video = project.preview
    ? `<video class="project-card-video" data-src="${project.preview}" muted loop playsinline preload="none"></video>`
    : "";

  return `<div class="col-md-6 mb-4">
  <div class="project-card" data-id="${index}" onclick="${onClickName}(this)" role="button" tabindex="0" aria-label="Open ${project.desc}">
    <div class="project-card-media">
      <img class="project-card-img" src="${project.src}" alt="${project.desc}" loading="lazy" />
      ${video}
    </div>
    <div class="project-card-info">
      <h4 class="project-card-title">${project.desc}</h4>
      <p class="project-card-tags">${getCardTags(project.modal.technologies)}</p>
    </div>
  </div>
</div>`;
}

function attachCardHover(container, projects) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  container.querySelectorAll(".project-card").forEach((card) => {
    const project = projects[+card.dataset.id];
    const img = card.querySelector(".project-card-img");
    const video = card.querySelector(".project-card-video");
    const slides = project.modal.src || [];
    let timer = null;
    let slideIndex = 0;
    let preloaded = false;

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });

    if (reduceMotion) return;

    card.addEventListener("mouseenter", () => {
      if (video) {
        if (!video.src) video.src = video.dataset.src;
        video.currentTime = 0;
        video
          .play()
          .then(() => card.classList.add("is-playing"))
          .catch(() => {});
        return;
      }

      if (slides.length < 2) return;
      if (!preloaded) {
        slides.forEach((url) => (new Image().src = url));
        preloaded = true;
      }
      slideIndex = 0;
      timer = setInterval(() => {
        slideIndex = (slideIndex + 1) % slides.length;
        img.src = slides[slideIndex];
      }, SLIDESHOW_INTERVAL_MS);
    });

    card.addEventListener("mouseleave", () => {
      if (video) {
        video.pause();
        card.classList.remove("is-playing");
        return;
      }
      clearInterval(timer);
      timer = null;
      img.src = project.src;
    });
  });
}

function populateModal(data) {
  const title = document.querySelector(".portfolio-modal-title");
  const description = document.querySelector(".portfolio-paragraph");
  // const image = document.querySelector('.modal-image');
  const carousel = document.querySelector(".carousel-inner");
  const carouselExample = document.querySelector("#carouselExample");
  const image = document.querySelector("#carousel-alternative");
  const images = document.querySelectorAll(".modal-image");
  const github = document.querySelector(".repo-btn a");
  const view = document.querySelector(".view-btn a");
  const videoBtn = document.querySelector(".video-btn");
  const video = videoBtn.querySelector("a");
  const logosContainer = document.querySelector(".modal-logos-container");

  title.innerHTML = data.title;
  description.innerHTML = data.desc;
  if (data.src.length === 1) {
    carouselExample.classList.add("hidden");
    image.classList.remove("hidden");
    image.src = data.src[0];
  } else {
    carouselExample.classList.remove("hidden");
    image.classList.add("hidden");

    carousel.innerHTML = data.src
      .map((url, index) =>
        index !== 0
          ? `<div class="carousel-item">
            <img class="modal-image rounded mb-3" src="${url}" alt="..." />
        
            </div>`
          : `<div class="carousel-item active">
            <img class="modal-image rounded mb-3" src="${url}" alt="..." />
            </div>`,
      )
      .join("");
  }

  // image.src = data.src;
  images.forEach((img) => (img.src = data.src));
  github.href = data.github;
  view.href = data.demo;
  if (data.video) {
    video.href = data.video;
    videoBtn.classList.remove("hidden");
  } else {
    video.removeAttribute("href");
    videoBtn.classList.add("hidden");
  }
  logosContainer.innerHTML = data.technologies.map(GetTextByType).join("");

  console.log(data.src);
}

function closeModal() {
  document.querySelector("body").style.overflow = "auto";

  let modal = document.querySelector(".Modal-container");
  modal.classList.remove("show");
}

function onFrontendProjectClicked(elem) {
  let id = +elem.dataset.id;

  // console.log(id)
  // console.log(proje[id])

  let modalData = frontendProjects[id].modal;

  populateModal(modalData);

  let modal = document.querySelector(".Modal-container");

  document.querySelector("body").style.overflow = "hidden";
  modal.classList.add("show");
}

function onDotNetProjectClicked(elem) {
  let id = +elem.dataset.id;

  // console.log(id)
  // console.log(projects[id])

  let modalData = fullstackProjects[id].modal;

  populateModal(modalData);

  let modal = document.querySelector(".Modal-container");

  document.querySelector("body").style.overflow = "hidden";
  modal.classList.add("show");
}

addEventListener("DOMContentLoaded", (event) => {
  const educationContainer = document.querySelector(".education-container");
  const iconsContainer = document.querySelector(".list-icons");
  const frontendContainer = document.querySelector(".frontend-projects");
  const dotnetContainer = document.querySelector(".dotnet-projects");

  educationContainer.innerHTML = education
    .map(
      (elem) =>
        `<div class="resume-item d-flex flex-column flex-md-row mb-5">
<div class="resume-content mr-auto">
  <h3 class="mb-0">${elem.uniName}</h3>
  <div class="subheading mb-3">${elem.program}</div>
</div>
<div class="resume-date text-md-right">
  <span class="text-primary">${elem.period}</span>
</div>
</div>`,
    )
    .join("");

  iconsContainer.innerHTML = skills
    .map(
      (elem) =>
        `<li class="list-inline-item"><i class="${elem.src}" title="${getIconTitle(elem.src)}"></i></li>`,
    )
    .join("");

  frontendContainer.innerHTML = frontendProjects
    .map((project, index) =>
      renderProjectCard(project, index, "onFrontendProjectClicked"),
    )
    .join("");

  dotnetContainer.innerHTML = fullstackProjects
    .map((project, index) =>
      renderProjectCard(project, index, "onDotNetProjectClicked"),
    )
    .join("");

  attachCardHover(frontendContainer, frontendProjects);
  attachCardHover(dotnetContainer, fullstackProjects);

  const myCarouselElement = document.querySelector("#carouselExample");

  const carousel = new bootstrap.Carousel(myCarouselElement, {
    //   interval: 2000,
    //   touch: false
  });
});
