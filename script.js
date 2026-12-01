// Central dataset for Gym Classes & Instructors
const gymClasses = [
  {
    id: "hiit-cardio",
    title: "HIIT & Metabolic Burn",
    category: "Cardio & Conditioning",
    level: "Advanced",
    duration: "45 mins",
    studio: "Studio A (Main Floor)",
    description: "High-intensity interval circuits designed to boost cardiovascular endurance and maximize calorie burn.",
    instructor: {
      name: "Süleyman Demir",
      initials: "MV",
      role: "Head Conditioning Coach",
      experience: "9 Years",
      certifications: "NASM-CPT, CrossFit Level 2",
      bio: "Marcus specializes in athletic conditioning and metabolic training, helping members build explosive stamina safely."
    }
  },
  {
    id: "powerlifting",
    title: "Powerlifting & Strength",
    category: "Strength Training",
    level: "Intermediate",
    duration: "60 mins",
    studio: "Iron Zone (Level 2)",
    description: "Structured barbell sessions focusing on squat, bench press, and deadlift technique with progressive overload.",
    instructor: {
      name: "Zehra Tepe",
      initials: "ER",
      role: "Strength & Performance Specialist",
      experience: "11 Years",
      certifications: "CSCS, USAPL Club Coach",
      bio: "Former national powerlifting medalist dedicated to teaching proper biomechanics and raw strength development."
    }
  },
  {
    id: "vinyasa-yoga",
    title: "Vinyasa Flow Yoga",
    category: "Mind & Mobility",
    level: "Beginner",
    duration: "50 mins",
    studio: "Zen Room (Level 3)",
    description: "Breath-synchronized movement sequences improving flexibility, core stability, and mental focus.",
    instructor: {
      name: "Mason greenwood",
      initials: "SL",
      role: "Senior Mobility & Yoga Instructor",
      experience: "7 Years",
      certifications: "RYT-500, FRC Mobility Specialist",
      bio: "Sophia blends traditional Vinyasa flow with modern joint mobility drills to relieve stress and prevent injury."
    }
  },
  {
    id: "kickboxing",
    title: "Combat Kickboxing",
    category: "Martial Arts",
    level: "Intermediate",
    duration: "55 mins",
    studio: "Combat Arena",
    description: "Fast-paced striking combinations using heavy bags and pads to sharpen reflexes, agility, and power.",
    instructor: {
      name: "Mehmet Yılmaz",
      initials: "DB",
      role: "Striking & Conditioning Coach",
      experience: "10 Years",
      certifications: "ISKA Certified Trainer, ACE-CPT",
      bio: "Devon brings a decade of ring experience into energetic, accessible group sessions for all fitness backgrounds."
    }
  },
  {
    id: "pilates-core",
    title: "Core & Posture Pilates",
    category: "Core & Recovery",
    level: "Beginner",
    duration: "45 mins",
    studio: "Zen Room (Level 3)",
    description: "Low-impact, high-precision mat exercises targeting deep abdominal muscles, spinal alignment, and balance.",
    instructor: {
      name: "Ahmet Kağan Yiğit",
      initials: "CB",
      role: "Certified Pilates Specialist",
      experience: "8 Years",
      certifications: "Stott Pilates Certified, BSc Kinesiology",
      bio: "With a background in kinesiology, Claire focuses on posture correction, rehabilitation support, and core endurance."
    }
  },
  {
    id: "indoor-cycling",
    title: "Rhythm Indoor Cycling",
    category: "Endurance Cardio",
    level: "Advanced",
    duration: "45 mins",
    studio: "Cycle Lab",
    description: "Beat-driven hill climbs and sprint intervals on stationary bikes for lower-body power and aerobic capacity.",
    instructor: {
      name: "Murat Turat",
      initials: "LM",
      role: "Endurance & Cycling Lead",
      experience: "6 Years",
      certifications: "Spinning® Master Instructor, ISSA-CPT",
      bio: "Lucas combines high-energy playlists with structured heart-rate zones to keep every ride challenging and motivating."
    }
  }
];

// Weekly schedule dataset linked to class IDs
const weeklySchedule = [
  { day: "Monday", time: "08:00 - 08:50", classId: "vinyasa-yoga", capacity: "14 / 20" },
  { day: "Monday", time: "18:00 - 18:45", classId: "hiit-cardio", capacity: "18 / 20" },
  { day: "Tuesday", time: "17:30 - 18:30", classId: "powerlifting", capacity: "10 / 12" },
  { day: "Tuesday", time: "19:00 - 19:55", classId: "kickboxing", capacity: "15 / 18" },
  { day: "Wednesday", time: "09:00 - 09:45", classId: "pilates-core", capacity: "12 / 16" },
  { day: "Wednesday", time: "18:30 - 19:15", classId: "indoor-cycling", capacity: "22 / 25" },
  { day: "Thursday", time: "18:00 - 18:45", classId: "hiit-cardio", capacity: "19 / 20" },
  { day: "Friday", time: "17:00 - 18:00", classId: "powerlifting", capacity: "11 / 12" },
  { day: "Friday", time: "18:30 - 19:25", classId: "kickboxing", capacity: "16 / 18" },
  { day: "Saturday", time: "10:30 - 11:20", classId: "vinyasa-yoga", capacity: "17 / 20" },
  { day: "Saturday", time: "12:00 - 12:45", classId: "indoor-cycling", capacity: "20 / 25" }
];

// Helper: retrieve URL query parameter
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Initialize page logic based on body data-page attribute
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "list") initListPage();
  if (page === "detail") initDetailPage();
  if (page === "form") initFormPage();
  if (page === "table") initTablePage();
});

/* ---------------------------------------------------
   1. LIST PAGE (index.html)
--------------------------------------------------- */
function initListPage() {
  const grid = document.getElementById("classesGrid");
  const filter = document.getElementById("levelFilter");

  function renderCards(level) {
    const filtered = level === "all"
      ? gymClasses
      : gymClasses.filter((item) => item.level === level);

    grid.innerHTML = filtered.map((item) => `
      <article class="card">
        <div>
          <span class="badge">${item.level}</span>
          <h2>${item.title}</h2>
          <p>${item.description}</p>
        </div>
        <div>
          <div class="card-meta">
            <div><strong>Instructor:</strong> ${item.instructor.name}</div>
            <div><strong>Duration:</strong> ${item.duration} • ${item.studio}</div>
          </div>
          <a href="instructor.html?id=${item.id}" class="btn btn-primary btn-block">
            View Instructor & Details
          </a>
        </div>
      </article>
    `).join("");
  }

  renderCards("all");
  filter.addEventListener("change", (e) => renderCards(e.target.value));
}

/* ---------------------------------------------------
   2. DETAIL PAGE (instructor.html)
--------------------------------------------------- */
function initDetailPage() {
  const container = document.getElementById("instructorDetail");
  const selectedId = getQueryParam("id") || localStorage.getItem("selectedClassId") || gymClasses[0].id;
  const item = gymClasses.find((c) => c.id === selectedId) || gymClasses[0];

  // Persist selected class for seamless navigation
  localStorage.setItem("selectedClassId", item.id);

  container.innerHTML = `
    <div class="detail-card">
      <div class="instructor-avatar">${item.instructor.initials}</div>
      <div class="detail-info">
        <span class="badge">${item.category}</span>
        <h1>${item.instructor.name}</h1>
        <p class="detail-role">${item.instructor.role} — ${item.title}</p>
        <p class="detail-bio">${item.instructor.bio}</p>

        <div class="detail-specs">
          <div>
            <strong>Experience</strong>
            <p>${item.instructor.experience}</p>
          </div>
          <div>
            <strong>Certifications</strong>
            <p>${item.instructor.certifications}</p>
          </div>
          <div>
            <strong>Class Level</strong>
            <p>${item.level} (${item.duration})</p>
          </div>
          <div>
            <strong>Location</strong>
            <p>${item.studio}</p>
          </div>
        </div>

        <div class="detail-actions">
          <a href="membership.html?class=${item.id}" class="btn btn-primary">
            Apply for ${item.title}
          </a>
          <a href="schedule.html" class="btn btn-outline">
            Check Weekly Schedule
          </a>
        </div>
      </div>
    </div>
  `;
}

/* ---------------------------------------------------
   3. FORM PAGE (membership.html)
--------------------------------------------------- */
function initFormPage() {
  const classSelect = document.getElementById("selectedClass");
  const form = document.getElementById("membershipForm");
  const resultBox = document.getElementById("formResult");

  // Populate select options dynamically
  gymClasses.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.title;
    option.textContent = `${item.title} (Coach: ${item.instructor.name})`;
    option.dataset.id = item.id;
    classSelect.appendChild(option);
  });

  // Pre-select class if passed via URL parameter or localStorage
  const preselectedId = getQueryParam("class") || localStorage.getItem("selectedClassId");
  if (preselectedId) {
    const matched = gymClasses.find((c) => c.id === preselectedId);
    if (matched) classSelect.value = matched.title;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateMembershipForm()) {
      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const chosenClass = classSelect.value;
      const planType = document.getElementById("planType").value;

      resultBox.innerHTML = `
        <h3>Application Submitted Successfully!</h3>
        <p>Thank you, <strong>${fullName}</strong>. Your membership request for <strong>${chosenClass}</strong> (${planType}) has been received.</p>
        <p>A confirmation email has been sent to <strong>${email}</strong>.</p>
      `;
      resultBox.classList.remove("hidden");
      form.reset();
    }
  });
}

function validateMembershipForm() {
  let isValid = true;

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selectedClass = document.getElementById("selectedClass").value;
  const planType = document.getElementById("planType").value;
  const terms = document.getElementById("terms").checked;

  // Clear previous errors
  document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

  if (fullName.length < 3) {
    document.getElementById("fullNameError").textContent = "Please enter at least 3 characters for your full name.";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phone.replace(/[\s()-]/g, ""))) {
    document.getElementById("phoneError").textContent = "Please enter a valid 10-15 digit phone number.";
    isValid = false;
  }

  if (!selectedClass) {
    document.getElementById("selectedClassError").textContent = "Please select a fitness branch/class.";
    isValid = false;
  }

  if (!planType) {
    document.getElementById("planTypeError").textContent = "Please choose a membership duration.";
    isValid = false;
  }

  if (!terms) {
    document.getElementById("termsError").textContent = "You must accept the membership terms to proceed.";
    isValid = false;
  }

  return isValid;
}

/* ---------------------------------------------------
   4. TABLE PAGE (schedule.html)
--------------------------------------------------- */
function initTablePage() {
  const tbody = document.getElementById("scheduleBody");
  const dayFilter = document.getElementById("dayFilter");

  function renderTable(selectedDay) {
    const rows = selectedDay === "all"
      ? weeklySchedule
      : weeklySchedule.filter((entry) => entry.day === selectedDay);

    tbody.innerHTML = rows.map((entry) => {
      const classObj = gymClasses.find((c) => c.id === entry.classId);
      return `
        <tr>
          <td><strong>${entry.day}</strong></td>
          <td>${entry.time}</td>
          <td>${classObj.title}</td>
          <td>
            <a href="instructor.html?id=${classObj.id}" class="table-link">
              ${classObj.instructor.name}
            </a>
          </td>
          <td>${classObj.studio}</td>
          <td><span class="badge">${classObj.level}</span></td>
          <td>${entry.capacity}</td>
        </tr>
      `;
    }).join("");
  }

  renderTable("all");
  dayFilter.addEventListener("change", (e) => renderTable(e.target.value));
}