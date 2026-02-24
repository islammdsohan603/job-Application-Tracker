const totalJobsCount = document.getElementById("total");
const interivewCount = document.getElementById("interivew");
const rejectedCount = document.getElementById("rejected");

const mainContainer = document.querySelector("main");
const allCardSection = document.getElementById("allCards");
const filterSection = document.getElementById("filterSection");
const allJobsCount = document.getElementById("allJobsCount");


let interivewList = [];
let rejectedList = [];

// ====COUNT ====
function calcultarCount() {
  const countJobs = allCardSection.children.length;

  interivewCount.innerText = interivewList.length;
  rejectedCount.innerText = rejectedList.length;
  totalJobsCount.innerText = countJobs;
  allJobsCount.innerText = interivewList.length // ✅ FIXED
}

// ==== FILTER BUTTON ====
const allFilterBtn = document.getElementById("all-filter-btn");
const interviewFilterBtn = document.getElementById("interview-filter-btn");
const rejectedFilterBtn = document.getElementById("rejected-filter-btn");

function togglingFunction(id) {
  // reset style
  [allFilterBtn, interviewFilterBtn, rejectedFilterBtn].forEach(btn => {
    btn.classList.add("bg-white");
    btn.classList.remove("bg-blue-500");
  });

  const selected = document.getElementById(id);
  selected.classList.remove("bg-white");
  selected.classList.add("bg-blue-500");

  // show section
  if (id === "interview-filter-btn") {
    filterSection.classList.remove("hidden");
    allCardSection.classList.add("hidden");
    interivewFunction();
  }
  else if (id === "all-filter-btn") {
    allCardSection.classList.remove("hidden");
    filterSection.classList.add("hidden");
  }
  else if (id === "rejected-filter-btn") {
    filterSection.classList.remove("hidden");
    allCardSection.classList.add("hidden");
    rejectFunction();
  }
}

// === MAIN CLICK ===
mainContainer.addEventListener("click", (e) => {
  const cards = e.target.closest(".card");
  if (!cards) return;

  const jobName = cards.querySelector(".job-name")?.innerText;
  const jobPost = cards.querySelector(".job-post")?.innerText;
  const salaryReanj = cards.querySelector(".salarye")?.innerText;
  const jobApplayBtn = cards.querySelector(".appley");
  const jobInfo = cards.querySelector(".info")?.innerText;

  // ====DELETE =====
  if (e.target.closest(".deleteIcon")) {
    cards.remove();

    interivewList = interivewList.filter(job => job.jobName !== jobName);
    rejectedList = rejectedList.filter(job => job.jobName !== jobName);

    refreshFilterView();
    calcultarCount();
    return;
  }

  const cardInfo = {
    jobName,
    jobPost,
    jobInfo,
    jobApplayBtn: "NOT APPLIED",
    salaryReanj
  };

  // === INTERVIEW ====
  if (e.target.classList.contains("interviewBtn")) {
    const existJobj = interivewList.find(job => job.jobName === jobName);

    if (!existJobj) {
      cards.className = "card mt-4 bg-white p-4 rounded-xl shadow-2xs4 border-l-4 border-green-400"
      cardInfo.jobApplayBtn = "APPLIED";
      interivewList.push(cardInfo);

      if (jobApplayBtn) {
        jobApplayBtn.classList.add("bg-green-500", "text-white");
        jobApplayBtn.innerText = "APPLIED";
        jobApplayBtn.classList.remove("bg-gray-300");
      }
    }

    rejectedList = rejectedList.filter(job => job.jobName !== jobName);
  }

  // ===REJECTED=====
  if (e.target.classList.contains("rejectedBtn")) {
    const existJobs = rejectedList.find(job => job.jobName === jobName);

    if (!existJobs) {
      cards.className = "card mt-4 bg-white p-4 rounded-xl shadow-2xs4 border-l-4 border-red-800"
      cardInfo.jobApplayBtn = "REJECTED";
      rejectedList.push(cardInfo);

      if (jobApplayBtn) {
        jobApplayBtn.innerText = "REJECTED";
        jobApplayBtn.classList.remove("bg-gray-300");
        jobApplayBtn.classList.add("bg-red-600", "text-white");
      }
    }

    interivewList = interivewList.filter(job => job.jobName !== jobName);
  }

  refreshFilterView();
  calcultarCount();
});

// ==== REFRESH FILTER ====
function refreshFilterView() {
  if (!filterSection.classList.contains("hidden")) {
    if (interviewFilterBtn.classList.contains("bg-blue-500")) {
      interivewFunction();
    } else if (rejectedFilterBtn.classList.contains("bg-blue-500")) {
      rejectFunction();
    }
  }
}

// ===== INTERVIEW RENDER ======
function interivewFunction() {
  filterSection.innerHTML = "";

  if (interivewList.length === 0) {
    filterSection.innerHTML = `
      <img src="jobs.png" alt="" class="mx-auto my-4">
      <p class="font-bold text-center my-2">No Jobs available</p>
      <p class="font-bold text-center my-2">Check back soon for new job opportunities</p>
    `;
    return;
  }

  for (let job of interivewList) {
    const div = document.createElement("div");
    div.className =
      "card mt-4 bg-white p-4 rounded-xl shadow-2xs border-l-4 border-green-400";

    div.innerHTML = createCardHTML(job);
    filterSection.appendChild(div);
  }
}

// =====REJECTED RENDER ======
function rejectFunction() {
  filterSection.innerHTML = "";

  if (rejectedList.length === 0) {
    filterSection.innerHTML = `
      <img src="jobs.png" alt="" class="mx-auto my-4">
      <p class="font-bold text-center my-2">No Jobs available</p>
      <p class="font-bold text-center my-2">Check back soon for new job opportunities</p>
    `;
    return;
  }

  for (let job of rejectedList) {
    const div = document.createElement("div");
    div.className =
      "card mt-4 bg-white p-4 rounded-xl shadow-2xs border-l-4 border-red-400";

    div.innerHTML = createCardHTML(job);
    filterSection.appendChild(div);
  }
}

// ====CARD TEMPLATE ====
function createCardHTML(job) {
  let statusClass = "bg-gray-400 text-black";

  if (job.jobApplayBtn === "APPLIED") {
    statusClass = "bg-green-500 text-white";
  } else if (job.jobApplayBtn === "REJECTED") {
    statusClass = "bg-red-500 text-white";
  }

  return `
    <div class="space-y-2 mb-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="job-name text-3xl font-bold">${job.jobName}</p>
          <p class="job-post text-xl font-bold">${job.jobPost}</p>
        </div>
        <div class="deleteIcon cursor-pointer">
          <i class="fa-solid fa-trash-can"></i>
        </div>
      </div>

      <p class="salarye">${job.salaryReanj}</p>

      <button class="px-5 py-2 font-bold mt-2 mb-2 rounded-xl appley ${statusClass}">
        ${job.jobApplayBtn}
      </button>

      <h4 class="info font-semibold">${job.jobInfo}</h4>

      <div class="flex flex-col sm:flex-row gap-6 mt-5">
        <button class="interviewBtn px-10 py-3 bg-white border-2 rounded-2xl font-bold cursor-pointer border-green-300">
          INTERVIEW
        </button>
        <button class="rejectedBtn px-10 py-3 border-2 border-red-400 rounded-2xl bg-white font-bold cursor-pointer">
          REJECTED
        </button>
      </div>
    </div>
  `;
}


calcultarCount();


