/* =====================================
   PROJECTS.JS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("project-container");

    /* ===========================
       PROJECT DATA
    =========================== */

    const qaProjects = [

        {

            title:"Playwright Automation mini bank",
            description:"Automation framework using Playwright.", 
              tools: " Google Sheets",
            link: "https://github.com/Chris99-j/mini-bank-playwright-tests"

        },

         {

            title:"Playwright Automation Balance sheet",
            description:"Automation framework using Playwright.", 
              tools: " Playwright, Typescript",
            link: "https://github.com/Chris99-j/balance-sheet-automation-test"

        },


        {

            title:"Robot Framework Automation",

            description:"Automation framework using Robot Framework.",
            tools: " Robot Framework",
             link: "https://github.com/Chris99-j/robot-framework-testing"

        },
         {

            title:"Software Testing Life Cycle (STLC)",

            description:"step-by-step process QA/Testers follow to test software and make sure it meets the requirements and is ready for release",
  tools: " Google Sheets",
             link: "https://docs.google.com/spreadsheets/d/1lo6z3ctEHEbEiRipl_25t2Rv77RShxVBL6loMwPh2SA/edit?usp=sharing"

        },

         {

            title:"Test Writing and Bug Finding",

            description:"Test Case Writing and Defect/Bug Finding Sample",
  tools: " Google Sheets",
             link: "https://docs.google.com/spreadsheets/d/1BstezY4yo0ULIQgFFYHpgnsDuzTKVBFEx14QsldFYZg/edit?usp=sharing"

        },

         {

            title:"Test Planning and Test Case Writing",
  tools: " Google Sheets",
            description:"Planning and writing effective test cases.",
             link: "https://docs.google.com/spreadsheets/d/1h44V3VgUcKJsX6MWmm8oxelmnKLNOA9mu7dCQKuU_pU/edit?usp=sharing"

        },

        {

            title:"Test Staging",
  tools: " Google Sheets",
            description:"Smoke and Regression Testing Sample",
             link: "https://docs.google.com/spreadsheets/d/1SPeC_LSdq2fvXGUsu92MeZLn1gUQJP_WwljO_rR9jZs/edit?usp=sharing"

        },
    

    ];

    const aiProjects = [

       
           {

            title:"Automated Data Submission & Storage Workflow",

            description:"Streamlines the process of submitting and storing data automatically. Integrates forms or inputs with n8n to process, validate, and store data directly into a MySQL database. Demonstrates practical automation skills in workflow orchestration, database interaction, and reliable backend data handling. ",
             tools: "n8n, Html and Css, Webhooks, MySql",
            link: "https://drive.google.com/file/d/1gW-iZRD4Ms-2D97JcZJPJ4I-odKmE-53/view?usp=sharing"


        },
           {

            title:"API Testing & CRUD Automation",

            description:"Automated testing for RESTful APIs covering Create, Read, Update, and Delete (CRUD) operations. Validates endpoints, ensures data integrity, and monitors responses for expected behavior. Demonstrates strong skills in API testing, automation, and backend validation using modern tools and frameworks.",
             tools: "n8n, json data, Mysql",
            link: "https://drive.google.com/drive/folders/1B1Pal4Ef0UdyX4YFB_tEuc7LK57jusn1?usp=sharing"


        },
         {

            title:"Send Motivational Message Every Morning",

            description:"Every morning, automatically fetch a motivational quote and send it to a Discord channel or text output. ",
             tools: "Make.com, Scheduler, Discord,Public API, Text parser, HTTP Make request",
            link: "https://drive.google.com/file/d/166fOn-z104U1oplPB-3fh7Ad2nueYFLA/view?usp=sharing"


        },

    ];

    const webProjects = [

        {

            title:"Online Shopping System",

            description:"Built a full e-commerce system with vendor onboarding, product catalog, cart management, and checkout workflow.",
             tools: "Html, Css, JavaScript, React, Typescript, Vite, Visual Studio Code",
            link: "https://github.com/Chris99-j/online-shopping",
demo: "https://chris99-j.github.io/online-shopping/"

        },

         {

            title:"Trading Platform Mockup",

            description:"Developed a responsive cryptocurrency trading platform interface featuring authentication screens, portfolio tracking, trading workflows, and interactive navigation.",
             tools: "HTML3, CSS3, JavaScript, Responsive Design, UI/UX, Vite, Visual Studio Code",
            link: "https://github.com/Chris99-j/trading",
demo: "https://chris99-j.github.io/trading/"

        },
          {

            title:"Mini Bank System",

            description:"Developed a banking application prototype featuring account management, fund transfers, transaction history, and responsive user interfaces.",
             tools: "Vue 3, Css, Typescript, Vite, Visual Studio Code",
            link: "https://github.com/Chris99-j/mini-bank",
demo: "https://chris99-j.github.io/mini-bank/"

        },
          {

            title:"Animal Care System",

            description:"Built a platform for managing animal profiles, health records, adoption workflows, and caretaker activities.",
             tools: "HTML5, CSS3, JavaScript, Responsive Design, Vite, Visual Studio Code",
            link: "https://github.com/Chris99-j/animal-care",
demo: "https://chris99-j.github.io/animal-care/"

        },
          {

            title:"Ease Ticketing System",

            description:"Developed an event ticketing platform supporting reservations, ticket sales, payment workflows, and customer support processes.",
             tools: "Vue, Javascript, Vite, Visual Studio Code",
            link: "https://github.com/Chris99-j/Ticket-Booking",
demo: "https://chris99-j.github.io/Ticket-Booking"

        },
          {

            title:"Nursing Case Management",

            description:"Developed a healthcare management platform for tracking patient cases, nursing diagnoses, treatment progress, and staff assignments.",
             tools: "HTML5, CSS3, JavaScript, Visual Studio Code",
            link: "https://github.com/Chris99-j/nursing-case",
demo: "https://chris99-j.github.io/nursing-case"

        },
          
          {

            title:"Hospital Appointment System",

            description:"Developed a scheduling platform that allows patients to book appointments, view doctor availability, and manage visits online.",
             tools: "HTML5, CSS3, JavaScript, Visual Studio Code",
            link: "https://github.com/Chris99-j/appointment-setter/",
demo: "https://chris99-j.github.io/appointment-setter/"

        },
         {

            title:"Offline AI Chatbot (LLM-Powered)",

            description:"Built a fully offline AI assistant capable of document analysis, question answering, and code generation using local large language models.",
             tools: "Python, Langchain, Ollama, FAISS, Streamlit, Visual Studio Code",
            link: "https://github.com/Chris99-j/offline-ai",
demo: null,

    demoNote: "Runs locally — not publicly hosted."

        },
         {

            title:"Hospital Appointment System",

            description:"Developed a scheduling platform that allows patients to book appointments, view doctor availability, and manage visits online.",
             tools: "HTML5, CSS3, JavaScript, Visual Studio Code",
            link: "https://github.com/Chris99-j/appointment-setter/",
demo: "https://chris99-j.github.io/appointment-setter/"

        },
         {

            title:"Auto Balance Sheet System",

            description:"Created a financial management tool that automatically calculates and balances assets, liabilities, and equity while supporting spreadsheet exports.",
             tools: "HTML5, CSS3, JavaScript, Excel Export, Visual Studio Code",
            link: "https://github.com/Chris99-j/balance-sheet/",
demo: "https://chris99-j.github.io/balance-sheet/"

        },
         {

            title:"Bug Tracker",

            description:"Built a defect management platform for logging, tracking, prioritizing, and exporting software issues throughout the software testing lifecycle.",
             tools: "REACT, CSS3, TypeScript, jsPDF, Visual Studio Code",
            link: "https://github.com/Chris99-j/bug-tracker/",
demo: "https://chris99-j.github.io/bug-tracker/"

        },
         {

            title:"Test Case Manager",

            description:"Developed a test documentation and management platform that allows QA teams to create, organize, maintain, and export structured test cases.",
             tools: "React, TypeScript, CSV Export, Visual Studio Code",
            link: "https://github.com/Chris99-j/test-case",
demo: "https://chris99-j.github.io/test-case"

        },
         {

            title:"Social Media Platform Mockup",

            description:"Built a social networking platform featuring user profiles, post sharing, reactions, comments, and a dynamic content feed.",
             tools: "HTML5, CSS3, JavaScript, Excel Export, Visual Studio Code",
            link: "https://github.com/Chris99-j/Social-med",
demo: "https://chris99-j.github.io/Social-med"

        },
    ];

    const mobileProjects = [

        {

            title:"Bank Application",

            description:"A Flutter-based mobile banking application with features for account management, fund transfers, and transaction history.",
             tools: "Flutter, Dart, UI, Android Studio, SDK, Android Debugger Bridge, Visual Studio Code",
            link: "https://drive.google.com/file/d/1gXNWKtgd-NOu6lRvorSyFF-obXsFHFPl/view?usp=sharing"


        },

    ];

    /* ===========================
       RENDER PROJECTS
    =========================== */

    function renderProjects(projects){

        container.innerHTML = "";

        projects.forEach(project=>{

            container.innerHTML += `

                <article class="project-card">


                    <div class="project-content">

                        <h3>${project.title}</h3>

                        <p>${project.description}</p>

                        <p><strong>⚙ Tools:</strong> ${project.tools}</p>

${project.link ? `
        <a href="${project.link}" target="_blank" class="project-link">
            View Project →
        </a>
        ` : ""}
       ${project.demo ? `
    <a href="${project.demo}" target="_blank" class="project-link">
        🚀 Live Demo
    </a>
` : project.demoNote ? `
    <span class="project-note">
        ⚠ ${project.demoNote}
    </span>
` : ""}
</div>
                    </div>

                </article>

            `;

        });

    }

    /* ===========================
       CATEGORY BUTTONS
    =========================== */

    const tabs = document.querySelectorAll(".tab");

    tabs.forEach(tab=>{

        tab.addEventListener("click",()=>{

            tabs.forEach(t=>t.classList.remove("active"));

            tab.classList.add("active");

            const category = tab.dataset.project;

            switch(category){

                case "qa":
                    renderProjects(qaProjects);
                    break;

                case "ai":
                    renderProjects(aiProjects);
                    break;

                case "web":
                    renderProjects(webProjects);
                    break;

                case "mobile":
                    renderProjects(mobileProjects);
                    break;

            }

        });

    });

    /* ===========================
       DEFAULT
    =========================== */

    renderProjects(qaProjects);

});
