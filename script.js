// Load Human Rights from JSON
fetch('rights.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("rights-container");
    if(container){
      data.forEach(right => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<h3>${right.title}</h3><p>${right.description}</p>`;
        container.appendChild(div);
      });
    }
  });

// Report Form Submission
const form = document.getElementById("reportForm");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("successMsg").innerText =
      "Your report has been submitted anonymously.";
    form.reset();
  });
}
