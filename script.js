function generateResume() {

    document.getElementById("r-name").innerText =
        document.getElementById("name").value || "Your Name";

    document.getElementById("r-role").innerText =
        document.getElementById("role").value || "Job Title";

    document.getElementById("r-email").innerText =
        document.getElementById("email").value;

    document.getElementById("r-phone").innerText =
        document.getElementById("phone").value;

    document.getElementById("r-summary").innerText =
        document.getElementById("summary").value;

    document.getElementById("r-experience").innerText =
        document.getElementById("experience").value || "Fresher";

    document.getElementById("r-internship").innerText =
        document.getElementById("internship").value;

    document.getElementById("r-education").innerText =
        document.getElementById("education").value;

    document.getElementById("r-declaration").innerText =
        document.getElementById("declaration").value;

    // Skills
    const skills = document.getElementById("skills").value.split(",");
    const skillsList = document.getElementById("r-skills");
    skillsList.innerHTML = "";

    skills.forEach(skill => {
        if (skill.trim() !== "") {
            const li = document.createElement("li");
            li.innerText = skill.trim();
            skillsList.appendChild(li);
        }
    });
}

function downloadPDF() {
    const resume = document.getElementById("resume");

    const options = {
        margin: [20, 20, 20, 20],
        filename: 'My_Resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: {
            scale: 2,
            scrollY: 0
        },
        jsPDF: {
            unit: 'pt',
            format: 'a4',
            orientation: 'portrait'
        },
        pagebreak: { mode: ['css', 'legacy'] }
    };

    html2pdf().set(options).from(resume).save();
}

