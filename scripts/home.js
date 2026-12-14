// home.js, at the top
import { classes, getStudentsByClass } from "./data.js";
// smoke test
// console.log(classes)
// it works  module connection successful

function renderClasses() {
  const classCard = document.getElementById("class-list");
  classes.forEach((cls) => {
    const card = document.createElement("li");
    card.classList.add("card");

    const className = document.createElement("h2");
    const studentCount = document.createElement("p");
    studentCount.classList.add('stuCount')

    className.textContent = cls.name;
    // dataId.textContent = cls.id;
    studentCount.textContent = `${getStudentsByClass(cls.id).length} pupils `;


    card.appendChild(className);
    // card.appendChild(dataId);
    card.appendChild(studentCount);

    classCard.appendChild(card);
  });
  
}

renderClasses();

export { renderClasses };
