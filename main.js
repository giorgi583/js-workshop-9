let drivers = "https://f1api.dev/api/drivers";
let data = fetch(drivers);
let obj;

data
  .then((res) => {
    if (!res.ok) throw new Error("something is wrong");
    else return res.json();
  })
  .then((result) => {
    obj = result;
    console.log(result);
    result.drivers.forEach((element, index) => {
      let driverName = document.createElement("h3");
      driverName.textContent = `${index + 1}. driver name: ${element.name}`;
      document.body.appendChild(driverName);
      let Surname = document.createElement("p");
      Surname.textContent = `driver surname: ${element.surname}`;
      document.body.appendChild(Surname);
      let nation = document.createElement("p");
      nation.textContent = `driver nationality: ${element.nationality}`;
      document.body.appendChild(nation);
    });
  })
  .catch((err) => console.log(err));

function filterArray(input) {
  input = document.getElementById("inpt").value;
  let arr = Array.from(document.getElementsByTagName("p"));
  let arr1 = Array.from(document.getElementsByTagName("h3"));
  arr1.forEach((element) => {
    element.classList.remove("hidden");
    if (!element.textContent.includes(input)) element.classList.add("hidden");
  });
  arr.forEach((element) => {
    element.classList.remove("hidden");
    if (!element.textContent.includes(input)) element.classList.add("hidden");
  });
}
