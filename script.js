
/* =====================================================
   DAYSPRING ACADEMY
   COMPLETE WEBSITE JAVASCRIPT
===================================================== */


/* =====================================================
   1. STUDENT DATABASE
===================================================== */

const students = [

    {
        name: "Ndubuisi Amarachi",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Idima Amarachi",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Chiwendu Amblessed",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Uchenna Chiamaka",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Ejike Stanley",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Obumneme Wisdom",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Bede Udoka",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Ekwunife Chinedu",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Emmanuel Chinoyerem",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Omire Emmanuella",
        gender: "Female",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Okafor Treasure",
        gender: "Female",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Peters Divine",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Magnus Samuel",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Ozokwelu Kosi",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Abijah Wisdom",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Udensi Victor",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Chukwudi Kingdavid",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Ahamefula Maurice",
        gender: "Male",
        age: 16,
        studentClass: "SS2"
    },

    {
        name: "Nsidibe Emediong",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    },

    {
        name: "Joseph Onyedikachi",
        gender: "Male",
        age: 15,
        studentClass: "SS2"
    }

];


/* =====================================================
   2. ALPHABETICAL SORTING
===================================================== */

students.sort(function(a, b) {

    return a.name.localeCompare(b.name);

});


/* =====================================================
   3. DISPLAY STUDENT TABLE
===================================================== */

const studentRows = document.getElementById("studentRows");

const studentCount = document.getElementById("studentCount");


function displayStudents(studentList) {

    if (!studentRows) return;

    studentRows.innerHTML = "";

    studentList.forEach(function(student, index) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${String(index + 1).padStart(2, "0")}</td>

            <td class="student-name">
                ${student.name}
            </td>

            <td>

                <span class="gender-badge ${student.gender.toLowerCase()}">

                    ${student.gender}

                </span>

            </td>

            <td>${student.age}</td>

            <td>

                <span class="class-badge">

                    ${student.studentClass}

                </span>

            </td>

        `;

        studentRows.appendChild(row);

    });


    if (studentCount) {

        studentCount.textContent =
            `Showing ${studentList.length} of ${students.length} students`;

    }

}


/* DISPLAY ALL STUDENTS */

displayStudents(students);


/* =====================================================
   4. STUDENT STATISTICS
===================================================== */

const totalStudents = students.length;

const maleStudents = students.filter(function(student) {

    return student.gender === "Male";

}).length;


const femaleStudents = students.filter(function(student) {

    return student.gender === "Female";

}).length;


const totalElement = document.getElementById("totalStudents");

const maleElement = document.getElementById("maleStudents");

const femaleElement = document.getElementById("femaleStudents");


if (totalElement) {

    totalElement.textContent = totalStudents;

}

if (maleElement) {

    maleElement.textContent = maleStudents;

}

if (femaleElement) {

    femaleElement.textContent = femaleStudents;

}


/* =====================================================
   5. STUDENT SEARCH
===================================================== */

const studentSearch = document.getElementById("studentSearch");


if (studentSearch) {

    studentSearch.addEventListener("input", function() {

        const searchValue = studentSearch.value.toLowerCase().trim();

        const filteredStudents = students.filter(function(student) {

            return (

                student.name.toLowerCase().includes(searchValue) ||

                student.gender.toLowerCase().includes(searchValue) ||

                student.studentClass.toLowerCase().includes(searchValue) ||

                String(student.age).includes(searchValue)

            );

        });

        displayStudents(filteredStudents);

    });

}


/* =====================================================
   6. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function() {

        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


/* =====================================================
   7. CLOSE MOBILE MENU AFTER CLICK
===================================================== */

if (mainNav) {

    const navigationLinks = mainNav.querySelectorAll("a");

    navigationLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("show");

            if (menuToggle) {

                menuToggle.innerHTML = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    });

}


/* =====================================================
   8. AUTOMATIC COPYRIGHT YEAR
===================================================== */

const yearElement = document.getElementById("year");


if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   9. CONTACT FORM
===================================================== */

// Enter the official school email address here.

const SCHOOL_EMAIL = "";


const contactForm = document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!SCHOOL_EMAIL) {

            alert(
                "Please configure the school's email address in script.js."
            );

            return;

        }


        const formData = new FormData(contactForm);

        const name = formData.get("name");

        const email = formData.get("email");

        const subject = formData.get("subject");

        const message = formData.get("message");


        const emailSubject = encodeURIComponent(
            "Dayspring Academy - " + subject
        );


        const emailBody = encodeURIComponent(

            "Name: " + name +

            "\nEmail: " + email +

            "\n\nMessage:\n" + message

        );


        window.location.href =

            "mailto:" + SCHOOL_EMAIL +

            "?subject=" + emailSubject +

            "&body=" + emailBody;

    });

}


/* =====================================================
   10. ACTIVE NAVIGATION
===================================================== */

const currentPage =

    window.location.pathname.split("/").pop() || "index.html";


const navLinks = document.querySelectorAll("#mainNav a");


navLinks.forEach(function(link) {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    } else {

        link.classList.remove("active");

    }

});


/* =====================================================
   11. SCROLL REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll(

    ".section-title, " +

    ".learning-card, " +

    ".value-card, " +

    ".director-content, " +

    ".welcome-text, " +

    ".contact-form-container"

);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function(element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}
